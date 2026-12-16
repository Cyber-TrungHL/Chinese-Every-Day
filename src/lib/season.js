import { useEffect, useState } from 'react'

// Bốn mùa theo giờ trong ngày: sáng là xuân, trưa là hạ, chiều là thu, tối là đông.
export const SEASONS = [
  { id: 'spring', hz: '春', name: 'Xuân', time: 'buổi sáng', from: 5, to: 11 },
  { id: 'summer', hz: '夏', name: 'Hạ', time: 'buổi trưa', from: 11, to: 16 },
  { id: 'autumn', hz: '秋', name: 'Thu', time: 'buổi chiều', from: 16, to: 19 },
  { id: 'winter', hz: '冬', name: 'Đông', time: 'buổi tối', from: 19, to: 29 },
]

export function seasonAt(date = new Date()) {
  const h = date.getHours() < 5 ? date.getHours() + 24 : date.getHours()
  return SEASONS.find((s) => h >= s.from && h < s.to) || SEASONS[3]
}

// Mùa hiện tại, tự đổi khi sang khung giờ mới (kiểm tra mỗi phút)
export function useSeason() {
  const [season, setSeason] = useState(() => seasonAt())
  useEffect(() => {
    const id = setInterval(() => setSeason((s) => (seasonAt().id === s.id ? s : seasonAt())), 60_000)
    return () => clearInterval(id)
  }, [])
  return season
}
