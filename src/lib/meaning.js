// Hai từ có chung ít nhất một nghĩa (tách theo , ; /) thì không dùng làm đáp án nhiễu cho nhau
const senses = (vi = '') =>
  vi.toLowerCase().split(/[,;/]/).map((x) => x.replace(/\(.*?\)/g, '').trim()).filter(Boolean)

export function sameMeaning(a, b) {
  const sa = new Set(senses(a))
  return senses(b).some((x) => sa.has(x))
}
