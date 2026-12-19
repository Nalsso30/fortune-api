// 모임 멤버 이름입니다. 따옴표 안의 이름을 바꾸거나 줄을 추가하세요.
const members = [
  "영수",
  "광수",
  "영식",
  "영호",
  "영철",
];

// /api/fortune 주소로 요청이 오면 실행됩니다.
module.exports = function handler(req, res) {
  // 멤버 중 한 명을 랜덤으로 고릅니다.
  const index = Math.floor(Math.random() * members.length);
  const member = members[index];

  // 이전 결과를 저장해 두지 않고 매번 새로 뽑게 합니다.
  res.setHeader("Cache-Control", "no-store");

  // 결과를 JSON으로 돌려줍니다.
  res.status(200).json({
    member: member,
    message: `오늘의 주인공은 ${member}님입니다!`,
    totalMembers: members.length,
  });
};
