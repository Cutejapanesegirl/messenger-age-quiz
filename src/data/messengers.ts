// Popularity windows are estimates for a party quiz, not official histories.
// Anchors: 정책브리핑(2019) 메신저 변천사, 한겨레(2015) 메신저 흥망,
// and public launch/shutdown dates (지니 1999–2010, 버디버디 2000–2012,
// MSN 1999–2013, 네이트온 2002–, 카카오톡 2010.3–, 마이피플 2010–2015,
// 챗온 2011–2015, 라인 2011–, 세이클럽 1999·타키 2002, 하이텔 1992–2004,
// 잼라이브 2018–2021). Peak years are when use in Korea was hard to miss.
// "end" is the cultural fade, which can be earlier than a legal shutdown.

export type IconName =
  | "bubble"
  | "bubbles"
  | "pager"
  | "phone"
  | "letter"
  | "heart"
  | "note"
  | "game"
  | "spark"
  | "camera"
  | "users"
  | "lock"
  | "case"
  | "school"
  | "shop"
  | "mic"
  | "ghost"
  | "bolt"
  | "flower"
  | "planet"
  | "book"
  | "home"
  | "dice"
  | "video"

export type AgeBand = {
  min: number
  max: number
  prime0: number
  prime1: number
  weight: number
}

export type Messenger = {
  id: string
  name: string
  mark: string
  era: string
  icon: IconName
  color: string
  ink: string
  /** 0–1, how widely the name is recognized. Used only to order screens. */
  fame: number
  start: number
  end: number
  peak0: number
  peak1: number
  /** Peak chance a person in the prime age band actually used it. */
  pen: number
  bands: AgeBand[]
}

type Age4 = [min: number, prime0: number, prime1: number, max: number]

type Row = {
  id: string
  name: string
  mark: string
  era: string
  icon: IconName
  color: string
  ink?: string
  fame: number
  y: [start: number, peak0: number, peak1: number, end: number]
  pen: number
  age: Age4
  alt?: Age4
  altW?: number
}

function row(r: Row): Messenger {
  const band = (age: Age4, weight: number): AgeBand => ({
    min: age[0],
    prime0: age[1],
    prime1: age[2],
    max: age[3],
    weight,
  })
  const bands = [band(r.age, 1)]
  if (r.alt) bands.push(band(r.alt, r.altW ?? 0.85))
  return {
    id: r.id,
    name: r.name,
    mark: r.mark,
    era: r.era,
    icon: r.icon,
    color: r.color,
    ink: r.ink ?? "#fffaf4",
    fame: r.fame,
    start: r.y[0],
    peak0: r.y[1],
    peak1: r.y[2],
    end: r.y[3],
    pen: r.pen,
    bands,
  }
}

const DARK = "#241C15"

export const MESSENGERS: Messenger[] = [
  row({ id: "beep", name: "삐삐", mark: "삐삐", era: "pager", icon: "pager", color: "#C47A45", fame: 0.84, y: [1993, 1995, 1998, 2000], pen: 0.62, age: [15, 17, 34, 44] }),
  row({ id: "city", name: "시티폰", mark: "시티", era: "pager", icon: "phone", color: "#8C4A32", fame: 0.36, y: [1997, 1997, 1999, 2000], pen: 0.2, age: [18, 20, 38, 48] }),
  row({ id: "chollian", name: "천리안 채팅", mark: "천리", era: "pc", icon: "bubbles", color: "#2C3E78", fame: 0.56, y: [1991, 1993, 1998, 2002], pen: 0.42, age: [15, 18, 32, 40] }),
  row({ id: "hitel", name: "하이텔 채팅", mark: "하이", era: "pc", icon: "bubble", color: "#3A4E9A", fame: 0.64, y: [1992, 1994, 1999, 2003], pen: 0.52, age: [14, 16, 30, 38] }),
  row({ id: "nownuri", name: "나우누리", mark: "나우", era: "pc", icon: "spark", color: "#5B5CE6", fame: 0.58, y: [1994, 1995, 1999, 2001], pen: 0.5, age: [13, 15, 24, 30] }),
  row({ id: "unitel", name: "유니텔", mark: "유니", era: "pc", icon: "planet", color: "#6C63D6", fame: 0.32, y: [1996, 1997, 2000, 2001], pen: 0.26, age: [14, 16, 28, 34] }),
  row({ id: "softmsg", name: "소프트메신저", mark: "소프트", era: "early", icon: "bubble", color: "#7A6A58", fame: 0.22, y: [1998, 1999, 2001, 2003], pen: 0.12, age: [16, 18, 32, 40] }),
  row({ id: "icq", name: "ICQ", mark: "ICQ", era: "early", icon: "flower", color: "#1F8A4C", fame: 0.34, y: [1997, 1998, 2002, 2004], pen: 0.14, age: [15, 17, 28, 34] }),

  row({ id: "yahoo", name: "야후 메신저", mark: "야후", era: "early", icon: "planet", color: "#7A3FF0", fame: 0.4, y: [1999, 2000, 2005, 2008], pen: 0.18, age: [14, 16, 30, 36] }),
  row({ id: "msn", name: "MSN 메신저", mark: "MSN", era: "early", icon: "bubble", color: "#3A6BFF", fame: 0.78, y: [1999, 2001, 2008, 2013], pen: 0.58, age: [16, 18, 34, 42] }),
  row({ id: "nudge", name: "MSN 넛지", mark: "넛지", era: "early", icon: "bolt", color: "#5B7CFF", fame: 0.5, y: [2005, 2006, 2010, 2012], pen: 0.36, age: [14, 16, 26, 32] }),
  row({ id: "genie", name: "드림위즈 지니", mark: "지니", era: "early", icon: "spark", color: "#8A63F6", fame: 0.7, y: [1999, 2000, 2006, 2010], pen: 0.48, age: [11, 13, 18, 23] }),
  row({ id: "buddy", name: "버디버디", mark: "버디", era: "teen", icon: "users", color: "#FF8A3D", fame: 0.88, y: [2000, 2002, 2009, 2012], pen: 0.74, age: [11, 13, 18, 22] }),
  row({ id: "sayclub", name: "세이클럽", mark: "세이", era: "teen", icon: "flower", color: "#E74680", fame: 0.74, y: [1999, 2000, 2004, 2008], pen: 0.6, age: [13, 14, 20, 25] }),
  row({ id: "taki", name: "타키", mark: "타키", era: "teen", icon: "ghost", color: "#C43B78", fame: 0.46, y: [2002, 2002, 2006, 2009], pen: 0.38, age: [13, 14, 20, 24] }),
  row({ id: "skylove", name: "하늘사랑 채팅", mark: "하늘", era: "teen", icon: "heart", color: "#5AA2E8", fame: 0.34, y: [1998, 1999, 2003, 2006], pen: 0.22, age: [16, 18, 28, 34] }),

  row({ id: "freechal", name: "프리챌", mark: "프리", era: "community", icon: "users", color: "#F07A3A", fame: 0.5, y: [1999, 2000, 2003, 2005], pen: 0.32, age: [15, 17, 28, 34] }),
  row({ id: "damoim", name: "다모임", mark: "다모", era: "community", icon: "home", color: "#D46A32", fame: 0.34, y: [1999, 2000, 2005, 2007], pen: 0.28, age: [16, 18, 30, 38] }),
  row({ id: "daumcafe", name: "다음 카페 채팅", mark: "다음", era: "community", icon: "bubbles", color: "#E07A00", fame: 0.72, y: [2000, 2001, 2007, 2011], pen: 0.48, age: [15, 17, 34, 42] }),
  row({ id: "iloveschool", name: "아이러브스쿨", mark: "학교", era: "community", icon: "school", color: "#2F6FED", fame: 0.66, y: [1999, 2000, 2001, 2002], pen: 0.55, age: [17, 20, 36, 46] }),
  row({ id: "paran", name: "파란 메신저", mark: "파란", era: "community", icon: "bubble", color: "#1C7ED6", fame: 0.4, y: [2005, 2006, 2009, 2011], pen: 0.16, age: [15, 17, 32, 40] }),
  row({ id: "navercafe", name: "네이버 카페 쪽지", mark: "카페", era: "community", icon: "letter", color: "#0E9A55", fame: 0.7, y: [2004, 2006, 2014, 2018], pen: 0.5, age: [16, 18, 40, 52] }),
  row({ id: "blogmemo", name: "블로그 안부", mark: "안부", era: "community", icon: "book", color: "#14946A", fame: 0.66, y: [2004, 2005, 2011, 2015], pen: 0.55, age: [14, 16, 30, 38] }),
  row({ id: "hangame", name: "한게임 쪽지", mark: "한게", era: "community", icon: "game", color: "#E39B12", ink: DARK, fame: 0.48, y: [2000, 2001, 2008, 2012], pen: 0.28, age: [12, 14, 28, 36] }),

  row({ id: "nateon", name: "네이트온", mark: "네온", era: "nate", icon: "bubble", color: "#FF5D3A", fame: 0.96, y: [2003, 2005, 2012, 2017], pen: 0.9, age: [13, 15, 34, 45] }),
  row({ id: "nickname", name: "대화명·음악", mark: "대화", era: "nate", icon: "note", color: "#FF7A59", fame: 0.7, y: [2004, 2005, 2009, 2011], pen: 0.72, age: [13, 14, 22, 26] }),
  row({ id: "cyworld", name: "싸이월드", mark: "싸이", era: "nate", icon: "home", color: "#FFC53D", ink: DARK, fame: 0.97, y: [2003, 2004, 2010, 2014], pen: 0.86, age: [12, 14, 30, 38] }),
  row({ id: "ilchon", name: "일촌평·방명록", mark: "일촌", era: "nate", icon: "heart", color: "#F0B429", ink: DARK, fame: 0.8, y: [2004, 2005, 2009, 2012], pen: 0.7, age: [13, 14, 24, 30] }),

  row({ id: "sms", name: "피처폰 문자", mark: "문자", era: "sms", icon: "phone", color: "#3D4A8A", fame: 0.92, y: [1999, 2002, 2009, 2012], pen: 0.86, age: [12, 14, 40, 55] }),
  row({ id: "groupsms", name: "단체 문자", mark: "단체", era: "sms", icon: "bubbles", color: "#5560A8", fame: 0.7, y: [2003, 2005, 2010, 2012], pen: 0.62, age: [13, 15, 26, 32] }),
  row({ id: "colormail", name: "컬러메일", mark: "컬러", era: "sms", icon: "letter", color: "#6D5BD0", fame: 0.4, y: [2001, 2002, 2006, 2008], pen: 0.28, age: [14, 16, 28, 34] }),
  row({ id: "emoticon", name: "문자 이모티콘", mark: "^^", era: "sms", icon: "spark", color: "#8B78F0", fame: 0.74, y: [2000, 2002, 2008, 2011], pen: 0.7, age: [12, 13, 22, 28] }),

  row({ id: "kakaotalk", name: "카카오톡", mark: "카톡", era: "kakao", icon: "bubble", color: "#FFE14A", ink: DARK, fame: 1, y: [2010, 2012, 2026, 2026], pen: 0.97, age: [9, 12, 64, 78] }),
  row({ id: "groupchat", name: "단톡방", mark: "단톡", era: "kakao", icon: "bubbles", color: "#F5C400", ink: DARK, fame: 0.95, y: [2011, 2012, 2026, 2026], pen: 0.92, age: [12, 14, 52, 66] }),
  row({ id: "mypeople", name: "마이피플", mark: "마이", era: "kakao", icon: "users", color: "#FF8F3A", fame: 0.55, y: [2010, 2010, 2012, 2015], pen: 0.28, age: [16, 18, 38, 46] }),
  row({ id: "chaton", name: "챗온", mark: "챗온", era: "kakao", icon: "phone", color: "#243E8C", fame: 0.48, y: [2011, 2012, 2014, 2015], pen: 0.18, age: [16, 18, 38, 48] }),
  row({ id: "line", name: "라인", mark: "라인", era: "kakao", icon: "bubble", color: "#14B8A6", fame: 0.88, y: [2011, 2011, 2015, 2019], pen: 0.4, age: [13, 15, 32, 40] }),
  row({ id: "linesticker", name: "라인 스티커", mark: "스티커", era: "kakao", icon: "flower", color: "#5ED6A8", ink: DARK, fame: 0.58, y: [2011, 2012, 2015, 2017], pen: 0.32, age: [12, 14, 26, 32] }),
  row({ id: "kakaostory", name: "카카오스토리", mark: "카스", era: "kakao", icon: "camera", color: "#FFB020", ink: DARK, fame: 0.84, y: [2012, 2012, 2016, 2019], pen: 0.64, age: [16, 18, 38, 48] }),
  row({ id: "band", name: "네이버 밴드", mark: "밴드", era: "kakao", icon: "users", color: "#0F9F6E", fame: 0.9, y: [2012, 2014, 2024, 2026], pen: 0.64, age: [24, 32, 55, 66] }),
  row({ id: "voicetalk", name: "보이스톡", mark: "보이스", era: "kakao", icon: "phone", color: "#F08A1F", fame: 0.6, y: [2012, 2013, 2020, 2026], pen: 0.48, age: [15, 18, 45, 60] }),
  row({ id: "openchat", name: "오픈채팅", mark: "오픈", era: "kakao", icon: "bubbles", color: "#E86A00", fame: 0.8, y: [2015, 2016, 2026, 2026], pen: 0.58, age: [14, 16, 34, 42] }),
  row({ id: "secret", name: "비밀채팅", mark: "비밀", era: "kakao", icon: "lock", color: "#3E4654", fame: 0.5, y: [2014, 2014, 2017, 2020], pen: 0.3, age: [16, 18, 36, 44] }),

  row({ id: "skype", name: "스카이프", mark: "스카이", era: "global", icon: "video", color: "#0E8EC4", fame: 0.6, y: [2004, 2006, 2016, 2019], pen: 0.32, age: [16, 18, 38, 48] }),
  row({ id: "gtalk", name: "구글 토크", mark: "지톡", era: "global", icon: "bubble", color: "#C45C12", fame: 0.26, y: [2005, 2007, 2012, 2013], pen: 0.12, age: [16, 18, 32, 38] }),
  row({ id: "hangouts", name: "행아웃", mark: "행아웃", era: "global", icon: "video", color: "#0F8A52", fame: 0.3, y: [2013, 2014, 2018, 2020], pen: 0.16, age: [16, 18, 34, 42] }),
  row({ id: "fbmessenger", name: "페북 메신저", mark: "페메", era: "global", icon: "bubble", color: "#6D4AFF", fame: 0.78, y: [2011, 2012, 2017, 2020], pen: 0.48, age: [16, 18, 32, 40] }),
  row({ id: "twitter", name: "트위터 DM", mark: "트위", era: "global", icon: "letter", color: "#1C7FBF", fame: 0.7, y: [2009, 2010, 2016, 2022], pen: 0.3, age: [16, 18, 32, 40] }),
  row({ id: "me2day", name: "미투데이", mark: "미투", era: "global", icon: "spark", color: "#3AA0D8", fame: 0.5, y: [2007, 2009, 2012, 2015], pen: 0.36, age: [16, 18, 30, 36] }),
  row({ id: "instagram", name: "인스타 DM", mark: "인스타", era: "global", icon: "camera", color: "#E23B78", fame: 0.95, y: [2014, 2016, 2026, 2026], pen: 0.8, age: [13, 16, 34, 44] }),
  row({ id: "tiktok", name: "틱톡 DM", mark: "틱톡", era: "global", icon: "note", color: "#1A1A1A", fame: 0.9, y: [2019, 2020, 2026, 2026], pen: 0.58, age: [11, 13, 24, 30] }),
  row({ id: "telegram", name: "텔레그램", mark: "텔레", era: "global", icon: "planet", color: "#0E9F7A", fame: 0.88, y: [2014, 2015, 2026, 2026], pen: 0.52, age: [14, 16, 36, 46] }),
  row({ id: "snapchat", name: "스냅챗", mark: "스냅", era: "global", icon: "ghost", color: "#F2D31B", ink: DARK, fame: 0.42, y: [2014, 2015, 2018, 2020], pen: 0.12, age: [13, 14, 22, 26] }),
  row({ id: "wechat", name: "위챗", mark: "위챗", era: "global", icon: "bubble", color: "#1F8F45", fame: 0.38, y: [2013, 2015, 2026, 2026], pen: 0.1, age: [18, 20, 40, 50] }),
  row({ id: "whatsapp", name: "왓츠앱", mark: "왓츠", era: "global", icon: "phone", color: "#1E9E62", fame: 0.4, y: [2010, 2014, 2026, 2026], pen: 0.12, age: [16, 18, 40, 50] }),
  row({ id: "imessage", name: "아이메시지", mark: "아이", era: "global", icon: "bubble", color: "#2F9E44", fame: 0.52, y: [2011, 2016, 2026, 2026], pen: 0.34, age: [13, 16, 36, 46] }),

  row({ id: "slack", name: "슬랙", mark: "슬랙", era: "work", icon: "case", color: "#6B2D78", fame: 0.52, y: [2015, 2017, 2026, 2026], pen: 0.3, age: [23, 26, 40, 46] }),
  row({ id: "jandi", name: "잔디", mark: "잔디", era: "work", icon: "case", color: "#0E9F6A", fame: 0.26, y: [2015, 2016, 2024, 2026], pen: 0.12, age: [24, 27, 42, 50] }),
  row({ id: "teams", name: "팀즈", mark: "팀즈", era: "work", icon: "users", color: "#4A4E9A", fame: 0.62, y: [2020, 2020, 2026, 2026], pen: 0.42, age: [22, 26, 50, 60] }),
  row({ id: "kakaowork", name: "카카오워크", mark: "워크", era: "work", icon: "case", color: "#E6B800", ink: DARK, fame: 0.3, y: [2020, 2021, 2026, 2026], pen: 0.14, age: [23, 26, 48, 58] }),
  row({ id: "zoom", name: "줌 채팅", mark: "줌", era: "work", icon: "video", color: "#2B7DE0", fame: 0.75, y: [2020, 2020, 2022, 2024], pen: 0.6, age: [14, 18, 55, 70] }),
  row({ id: "meet", name: "구글 Meet", mark: "밋", era: "work", icon: "video", color: "#0E7C72", fame: 0.38, y: [2020, 2020, 2023, 2026], pen: 0.36, age: [14, 18, 50, 64] }),
  row({ id: "blind", name: "블라인드", mark: "블라", era: "work", icon: "ghost", color: "#1F2933", fame: 0.58, y: [2014, 2016, 2026, 2026], pen: 0.32, age: [24, 27, 42, 50] }),

  row({ id: "discord", name: "디스코드", mark: "디스", era: "youth", icon: "game", color: "#4338CA", fame: 0.9, y: [2017, 2019, 2026, 2026], pen: 0.5, age: [12, 14, 26, 32] }),
  row({ id: "jamlive", name: "잼라이브", mark: "잼라", era: "youth", icon: "dice", color: "#E23B3B", fame: 0.66, y: [2018, 2018, 2019, 2020], pen: 0.42, age: [12, 14, 34, 46] }),
  row({ id: "zepeto", name: "제페토", mark: "제페", era: "youth", icon: "spark", color: "#7A5CFF", fame: 0.78, y: [2018, 2019, 2023, 2026], pen: 0.52, age: [8, 10, 16, 19] }),
  row({ id: "snow", name: "스노우", mark: "스노", era: "youth", icon: "camera", color: "#7ED0D6", ink: DARK, fame: 0.58, y: [2015, 2015, 2018, 2020], pen: 0.4, age: [13, 14, 24, 28] }),
  row({ id: "azar", name: "아자르", mark: "아자", era: "youth", icon: "video", color: "#E24B6A", fame: 0.38, y: [2014, 2015, 2018, 2020], pen: 0.22, age: [16, 18, 26, 30] }),
  row({ id: "clubhouse", name: "클럽하우스", mark: "클럽", era: "youth", icon: "mic", color: "#C4A36A", ink: DARK, fame: 0.5, y: [2021, 2021, 2021, 2021], pen: 0.22, age: [20, 23, 36, 42] }),
  row({ id: "roblox", name: "로블록스 채팅", mark: "로블", era: "youth", icon: "game", color: "#D61F4A", fame: 0.52, y: [2019, 2020, 2026, 2026], pen: 0.48, age: [7, 9, 13, 16] }),
  row({ id: "minecraft", name: "마크 채팅", mark: "마크", era: "youth", icon: "game", color: "#5E9A3A", fame: 0.58, y: [2013, 2014, 2019, 2022], pen: 0.34, age: [8, 10, 18, 22] }),

  row({ id: "afreeca", name: "아프리카TV", mark: "아프", era: "live", icon: "mic", color: "#F25C05", fame: 0.72, y: [2007, 2010, 2019, 2023], pen: 0.34, age: [13, 15, 28, 34] }),
  row({ id: "chzzk", name: "치지직", mark: "치지", era: "live", icon: "mic", color: "#222222", fame: 0.46, y: [2024, 2024, 2026, 2026], pen: 0.28, age: [14, 16, 30, 36] }),
  row({ id: "twitch", name: "트위치 채팅", mark: "트위치", era: "live", icon: "video", color: "#7C3AED", fame: 0.52, y: [2015, 2017, 2022, 2024], pen: 0.28, age: [14, 16, 28, 34] }),
  row({ id: "vlive", name: "브이라이브", mark: "브이", era: "live", icon: "heart", color: "#3DDC84", ink: DARK, fame: 0.56, y: [2015, 2016, 2020, 2022], pen: 0.4, age: [13, 14, 26, 30] }),
  row({ id: "weverse", name: "위버스", mark: "위버", era: "live", icon: "heart", color: "#B6E36B", ink: DARK, fame: 0.6, y: [2019, 2020, 2026, 2026], pen: 0.36, age: [12, 14, 28, 34] }),
  row({ id: "bubble", name: "버블", mark: "버블", era: "live", icon: "letter", color: "#6D4AFF", fame: 0.38, y: [2020, 2021, 2026, 2026], pen: 0.16, age: [13, 15, 26, 30] }),
  row({ id: "spoon", name: "스푼", mark: "스푼", era: "live", icon: "mic", color: "#E84393", fame: 0.3, y: [2017, 2018, 2021, 2023], pen: 0.16, age: [15, 17, 28, 34] }),

  row({ id: "everytime", name: "에브리타임", mark: "에타", era: "life", icon: "school", color: "#E03131", fame: 0.7, y: [2016, 2017, 2026, 2026], pen: 0.8, age: [18, 19, 24, 26] }),
  row({ id: "classting", name: "클래스팅", mark: "클래", era: "life", icon: "school", color: "#0B98D6", fame: 0.46, y: [2013, 2015, 2024, 2026], pen: 0.42, age: [9, 11, 15, 17], alt: [28, 32, 48, 58], altW: 0.9 }),
  row({ id: "battlenet", name: "배틀넷", mark: "배틀", era: "life", icon: "game", color: "#1478D4", fame: 0.6, y: [1998, 2000, 2010, 2013], pen: 0.42, age: [12, 14, 26, 32] }),
  row({ id: "lol", name: "롤 채팅", mark: "롤", era: "life", icon: "game", color: "#C6A15B", ink: DARK, fame: 0.76, y: [2012, 2013, 2020, 2026], pen: 0.5, age: [12, 14, 26, 32] }),
  row({ id: "karrot", name: "당근 채팅", mark: "당근", era: "life", icon: "shop", color: "#F26419", fame: 0.9, y: [2016, 2018, 2026, 2026], pen: 0.7, age: [20, 26, 52, 64] }),
  row({ id: "bunjang", name: "번개장터", mark: "번개", era: "life", icon: "shop", color: "#E23B62", fame: 0.52, y: [2014, 2017, 2024, 2026], pen: 0.32, age: [16, 18, 32, 40] }),
  row({ id: "joonggonara", name: "중고나라 톡", mark: "중고", era: "life", icon: "shop", color: "#E0A100", ink: DARK, fame: 0.64, y: [2011, 2012, 2016, 2018], pen: 0.34, age: [18, 20, 40, 50] }),
  row({ id: "talktalk", name: "네이버 톡톡", mark: "톡톡", era: "life", icon: "shop", color: "#12A150", fame: 0.38, y: [2015, 2017, 2026, 2026], pen: 0.28, age: [20, 24, 48, 60] }),
  row({ id: "threads", name: "스레드", mark: "스레드", era: "life", icon: "bubbles", color: "#2A2A2A", fame: 0.4, y: [2023, 2024, 2026, 2026], pen: 0.22, age: [16, 18, 34, 42] }),
  row({ id: "xhs", name: "샤오홍슈", mark: "홍슈", era: "life", icon: "book", color: "#E11D48", fame: 0.38, y: [2022, 2023, 2026, 2026], pen: 0.2, age: [16, 18, 30, 36] }),
  row({ id: "youtube", name: "유튜브 채팅", mark: "유튜브", era: "life", icon: "video", color: "#D3122A", fame: 0.85, y: [2015, 2017, 2026, 2026], pen: 0.52, age: [12, 14, 36, 48] }),
  row({ id: "steam", name: "스팀 채팅", mark: "스팀", era: "life", icon: "game", color: "#1B2838", fame: 0.4, y: [2012, 2014, 2022, 2026], pen: 0.22, age: [12, 14, 28, 34] }),
]

export const FIRST_IDS = [
  "kakaotalk",
  "zepeto",
  "nateon",
  "instagram",
  "cyworld",
  "discord",
  "buddy",
  "sms",
  "telegram",
] as const

export const BY_ID: ReadonlyMap<string, Messenger> = new Map(
  MESSENGERS.map((item) => [item.id, item]),
)

const seenIds = new Set<string>()
for (const item of MESSENGERS) {
  if (seenIds.has(item.id)) throw new Error(`duplicate messenger ${item.id}`)
  seenIds.add(item.id)
}
if (MESSENGERS.length !== 90) {
  throw new Error(`expected 90 messengers, got ${MESSENGERS.length}`)
}
for (const id of FIRST_IDS) {
  if (!BY_ID.has(id)) throw new Error(`missing first-screen item ${id}`)
}
