
/**
 * config.js
 * Horse Racing game configuration.
 */

const CONFIG = {
	// ==========================================
	// LANES (HORSES = COUNTRY FLAGS)
	// ==========================================
	lanes: [
		{ id: 0, name: "Morocco", flag: "🇲🇦", color: "#FF0000", aliases: ["ma", "morocco", "maroc", "المغرب"] },
		{ id: 1, name: "Algeria", flag: "🇩🇿", color: "#00AA55", aliases: ["dz", "algeria", "algerie", "الجزائر"] },
		{ id: 2, name: "Israel", flag: "🇮🇱", color: "#4488FF", aliases: ["il", "israel", "israeli", "إسرائيل", "اسرائيل"] },
		{ id: 3, name: "Egypt", flag: "🇪🇬", color: "#D4AA00", aliases: ["eg", "egypt", "مصر"] },
	],

	// ==========================================
	// GIFT → LANE MAPPING
	// Array index = lane index
	// 0 = Morocco, 1 = Algeria, 2 = Israel, 3 = Egypt
	// ==========================================
	giftTiers: [
		{
			coins: 1,
			gifts: [
				{ name: "Rose", emoji: "🌹" },
				{ name: "GG", emoji: "✌️" },
				{ name: "Ice Cream Cone", emoji: "🍦" },
				{ name: "Finger Heart", emoji: "🫰" },
			],
		},
		{
			coins: 5,
			gifts: [
				{ name: "Hand Heart", emoji: "💕" },
				{ name: "Little Crown", emoji: "👑" },
				{ name: "Butterfly", emoji: "🦋" },
				{ name: "Love You", emoji: "💗" },
			],
		},
		{
			coins: 10,
			gifts: [
				{ name: "Perfume", emoji: "💐" },
				{ name: "Doughnut", emoji: "🍩" },
				{ name: "Cap", emoji: "🧢" },
				{ name: "Paper Crane", emoji: "🕊️" },
			],
		},
		{
			coins: 99,
			gifts: [
				{ name: "Garland", emoji: "🏵️" },
				{ name: "Singing Mic", emoji: "🎤" },
				{ name: "Star", emoji: "⭐" },
				{ name: "Concert", emoji: "🎸" },
			],
		},
	],

	// ==========================================
	// RACE PHASES & TIMING
	// ==========================================
	phases: {
		waiting: { duration: Infinity },
		countdown: { duration: 10_000 },
		racing: { duration: 120_000 },
		finished: { duration: 8_000 },
		cooldown: { duration: 5_000 },
	},

	// ==========================================
	// RACE MECHANICS
	// ==========================================
	finishLine: 1000,

	chatDistance: 3,

	giftToDistance(giftValue) {
		return Math.round(5 + 3 * Math.sqrt(giftValue));
	},

	/**
	 * Resolve gift → lane index.
	 */
	giftToLane(giftName, giftId, laneCount) {
		if (!this._giftNameMap) {
			this._giftNameMap = {};
			for (const tier of this.giftTiers) {
				tier.gifts.forEach((g, idx) => {
					this._giftNameMap[g.name.toLowerCase()] = idx;
				});
			}
		}

		const key = (giftName || "").toLowerCase();

		if (key && this._giftNameMap[key] !== undefined) {
			return this._giftNameMap[key];
		}

		return Math.abs(giftId || 0) % laneCount;
	},

	/**
	 * Get gift emoji by name.
	 */
	getGiftEmoji(giftName) {
		if (!this._giftEmojiMap) {
			this._giftEmojiMap = {};
			for (const tier of this.giftTiers) {
				for (const g of tier.gifts) {
					this._giftEmojiMap[g.name.toLowerCase()] = g.emoji;
				}
			}
		}

		return this._giftEmojiMap[(giftName || "").toLowerCase()] || "🎁";
	},

	/**
	 * Get all gift emojis for a lane.
	 */
	getLaneGiftEmojis(laneIdx) {
		return this.giftTiers
			.map((tier) => tier.gifts[laneIdx]?.emoji)
			.filter(Boolean);
	},

	/**
	 * Chat-based lane selection.
	 * Number 1-4 or country name/code.
	 */
	chatToLane(comment) {
		const text = (comment || "").toLowerCase().trim();

		if (!text) return -1;

		const num = parseInt(text, 10);
		if (num >= 1 && num <= this.lanes.length) {
			return num - 1;
		}

		if (!this._chatAliasMap) {
			this._chatAliasMap = {};

			for (const lane of this.lanes) {
				this._chatAliasMap[lane.name.toLowerCase()] = lane.id;

				for (const alias of lane.aliases || []) {
					this._chatAliasMap[alias.toLowerCase()] = lane.id;
				}
			}
		}

		return this._chatAliasMap[text] ?? -1;
	},
};

// Make available in both module and browser global contexts
if (typeof module !== "undefined" && module.exports) {
	module.exports = CONFIG;
} else {
	window.RACE_CONFIG = CONFIG;
}
