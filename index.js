// Simple Bangla Date Hook for Qwik (and also works in React/Vue)
function getBanglaDate() {
    const months = [
        "বৈশাখ", "জ্যৈষ্ঠ", "আষাঢ়", "শ্রাবণ", "ভাদ্র", "আশ্বিন",
        "কার্তিক", "অগ্রহায়ণ", "পৌষ", "মাঘ", "ফাল্গুন", "চৈত্র"
    ];

    const now = new Date();
    const banglaYear = now.getFullYear() - 593; // Approximation
    const monthIndex = (now.getMonth() + 9) % 12; // Rough shift for Bangla months
    const day = now.getDate();

    return `${day} ${months[monthIndex]}, ${banglaYear} বঙ্গাব্দ`;
}

module.exports = getBanglaDate;
