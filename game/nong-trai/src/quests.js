const pool = [
  ["plant", 5, "Trồng # cây bất kỳ"],
  ["berry", 3, "Thu hoạch # cây Dâu tây", true],
  ["water", 4, "Tưới nước # lần"],
  ["sell", 100, "Bán nông sản được # xu"],
  ["wet", 1, "Thu hoạch # cây có biến thể Ướt"],
  ["night", 2, "Trồng cây vào ban đêm # lần", true],
  ["buy", 3, "Mua # hạt giống"],
  ["new", 1, "Khám phá # biến thể mới", true],
  ["pick", 4, "Thu hoạch # cây bất kỳ"],
];
export function daily(s, day) {
  if (day === s.day) return;
  s.day = day;
  const options = pool.filter(
    ([id]) => id !== "new" || Object.keys(s.book).length < 150,
  );
  s.tasks = Array.from({ length: 3 }, () => {
    const [id, count, label, hard] = options.splice(
      Math.floor(Math.random() * options.length),
      1,
    )[0];
    const level = Math.min(6, s.level - 1),
      goal = count + Math.floor(level / 2) * (id === "sell" ? 20 : 1);
    return {
      id,
      goal,
      label: label.replace("#", goal),
      hard: !!hard,
      progress: 0,
      paid: false,
      coins: (hard ? 85 : 50) + level * 5,
      xp: (hard ? 18 : 10) + level,
    };
  });
}
export function advance(s, id, n, notify) {
  for (const q of s.tasks)
    if (q.id === id && q.progress < q.goal) {
      q.progress = Math.min(q.goal, q.progress + n);
      if (q.progress === q.goal)
        notify(
          "Hoàn thành nhiệm vụ! Nhận " + q.coins + " xu trong bảng nhiệm vụ.",
        );
    }
}
