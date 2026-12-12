/**
 * config.js
 * Horse Racing game configuration (Single lane: Morocco, auto-start, tap/like-based speed).
 */

const CONFIG = {
	// ==========================================
	// LANES (SINGLE CONTENDER: MOROCCO)
	// ==========================================
	lanes: [
		{
			id: 0,
			name: "Morocco",
			flag: "🇲🇦",
			color: "#FF0000",
			aliases: ["ma", "morocco", "maroc", "المغرب", "1"],
		},
	],

	// ==========================================
	// RACE PHASES & TIMING (AUTO-START)
	// ==========================================
	autoStart: true,

	phases: {
		waiting: { duration: 1_000, autoStart: true },
		countdown: { duration: 10_000 },
		racing: { duration: 120_000 },
		finished: { duration: 8_000 },
		cooldown: { duration: 5_000 },
	},

	// ==========================================
	// RACE MECHANICS (TAP / LIKE & CHAT)
	// ==========================================
	finishLine: 1000,

	// المسافة التي يقطعها الحصان مع كل تكبيسة (Like / Tap)
	tapDistance: 4,

	// المسافة التي يقطعها الحصان مع كل تعليق في الدردشة
	chatDistance: 3,

	/**
	 * حساب المسافة المضافة من التكبيسات (يدعم تكبيسة واحدة أو دفعة تكبيسات من TikTok)
	 */
	tapToDistance(likeCount = 1) {
		const count = Math.max(0, Number(likeCount) || 0);
		return Math.round(count * this.tapDistance);
	},

	/**
	 * إرجاع مسار المغرب دائماً (المسار الوحيد)
	 */
	getLane() {
		return this.lanes[0];
	},

	/**
	 * أي تفاعل أو تعليق يدعم المغرب مباشرة (المسار 0)
	 */
	chatToLane(comment) {
		const text = String(comment || "").toLowerCase().trim();
		if (!text) return -1;
		return 0;
	},
};

// Make available in both module and browser global contexts
if (typeof module !== "undefined" && module.exports) {
	module.exports = CONFIG;
} else {
	window.RACE_CONFIG = CONFIG;
}
