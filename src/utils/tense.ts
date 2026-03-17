/**
 * 日付が過去かどうかを判定し、過去形HTMLを返す。
 *
 * - htmlPast が指定されていればそれを返す
 * - なければ AUTO_RULES で自動変換する
 * - 未来・当日はそのまま html を返す
 */

// 自動変換ルール: [正規表現, 置換後テキスト]
// 上から順に適用されるため、長いパターンを先に書く
const AUTO_RULES: [RegExp, string][] = [
  [/する予定です/g, "しました"],
  [/する予定/g,     "した"],
  [/予定です/g,     "行われました"],
  [/します/g,       "しました"],
  [/でます/g,       "でました"],
  [/ます/g,         "ました"],
  [/参加者募集/g,   "開催されました"],
  [/募集中/g,       "終了しました"],
];

function parseEventDate(datetime: string): Date | null {
  // "YYYY-M-D" 形式を抽出（"2026-2-21" や "2025-11.7-9" にも対応）
  const m = datetime.match(/(\d{4})-(\d{1,2})[.\-](\d{1,2})/);
  if (m) {
    return new Date(parseInt(m[1]), parseInt(m[2]) - 1, parseInt(m[3]));
  }
  // 日が取れない場合は年月のみ
  const m2 = datetime.match(/(\d{4})-(\d{1,2})/);
  if (m2) {
    return new Date(parseInt(m2[1]), parseInt(m2[2]) - 1, 1);
  }
  return null;
}

export function resolveHtml(
  datetime: string,
  html: string,
  htmlPast?: string
): string {
  const eventDate = parseEventDate(datetime);
  if (!eventDate) return html;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (eventDate >= today) return html;

  // data-past 相当: htmlPast が指定されていれば優先
  if (htmlPast) return htmlPast;

  // 自動変換
  return AUTO_RULES.reduce((s, [pattern, replacement]) => s.replace(pattern, replacement), html);
}
