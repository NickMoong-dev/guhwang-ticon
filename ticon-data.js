/**
 * 구황작물티콘 300종 시안 데이터 (6캐릭터 × 10테마 × 5종 = 300종)
 * - 카카오 이모티콘 · LINE · OGQ · 디시콘 규격에 맞춘 손그림 시안 스펙
 * - 튜플 포맷: [id, char, caption, note, face, pose, prop, fx, motion, keywords, best?]
 */

export const TICON_CHARACTERS = [
  {
    id: 'gamja',
    name: '수미 감자',
    emoji: '🥔',
    badgeBg: '#fff2cc',
    color: '#e5b86e',
    tagline: '새싹 달린 만능 주인공 · 맑눈광과 허당 사이',
    personality: '따뜻하고 무던하지만 가끔 뼈 때리는 일상 만능 캐',
  },
  {
    id: 'goguma',
    name: '꿀고구마',
    emoji: '🍠',
    badgeBg: '#ffe2ec',
    color: '#a94868',
    tagline: '자줏빛 매력 뿜뿜 · 열정·주접·시크 담당',
    personality: '감정 표현이 화끈하고 사랑도 빡침도 진심인 타입',
  },
  {
    id: 'algamja',
    name: '아기 알감자',
    emoji: '🌱',
    badgeBg: '#dff6d4',
    color: '#f0cf93',
    tagline: '뽀짝 동글한 막내 · 응애·애교·눈물 담당',
    personality: '작고 소중해서 뭐든 용서받고 싶은 애교쟁이 막내',
  },
  {
    id: 'corn',
    name: '톡톡 옥수수',
    emoji: '🌽',
    badgeBg: '#fff6b8',
    color: '#f5c842',
    tagline: '알갱이 톡톡 텐션 · 오버액션·응원·드립왕',
    personality: '리액션이 제일 크고 분위기 띄우는 데 진심인 인싸',
  },
  {
    id: 'chestnut',
    name: '까칠 밤톨',
    emoji: '🌰',
    badgeBg: '#f3e2d0',
    color: '#8c4e2d',
    tagline: '뾰족 꼭지 츤데레 · 팩폭·현타·칼답 장인',
    personality: '겉은 뾰족하고 시니컬한데 은근히 다 챙겨주는 츤데레',
  },
  {
    id: 'pumpkin',
    name: '포근 단호박',
    emoji: '🎃',
    badgeBg: '#e1f2d5',
    color: '#5c8c42',
    tagline: '단호하지만 포근한 맏형 · 힐링·위로·플렉스',
    personality: '평소엔 푸근한 치유계지만 거절할 땐 단호박처럼 단호함',
  },
];

export const TICON_THEMES = [
  { id: 'daily', icon: '☀️', name: '일상·인사·리액션', short: '일상·인사', color: '#fff3c4', desc: '단톡방·개인톡 매일 쓰는 기본 인사, 오케이, 감사 리액션' },
  { id: 'work', icon: '💼', name: '직장인·출퇴근·야근', short: '직장·출퇴근', color: '#dff0ff', desc: '출근 현타, 칼퇴 기원, 월요병, 팀플 공감 직장인 팩' },
  { id: 'love', icon: '💕', name: '연애·썸·애교·주접', short: '연애·애교', color: '#ffe0ea', desc: '보고싶어, 심쿵, 삐짐, 커플·친구 애교 뿜뿜' },
  { id: 'cheer', icon: '✨', name: '응원·위로·칭찬·토닥', short: '응원·위로', color: '#e2f6d5', desc: '고생했어, 토닥토닥, 합격 기원, 최고다 칭찬 스탬프' },
  { id: 'anger', icon: '🔥', name: '빡침·억울·팩폭·극대노', short: '빡침·팩폭', color: '#ffd8cc', desc: '킹받네, 억울해, 참을 인, 단호박 거절 & 사이다 팩폭' },
  { id: 'lazy', icon: '🛋️', name: '집순이·귀차니즘·방전', short: '집순이·방전', color: '#ebe4ff', desc: '이불 밖 위험, 배터리 1%, 눕고만 싶은 무기력 공감' },
  { id: 'food', icon: '🍗', name: '먹방·야식·카페·다이어트', short: '먹방·야식', color: '#ffe8c2', desc: '점메추, 야식 유혹, 아아 수혈, 다이어트는 내일부터' },
  { id: 'meme', icon: '⚡', name: '밈·드립·주접·인터넷어', short: '밈·드립', color: '#d8f4f0', desc: '럭키비키, 폼 미쳤다, 맑눈광, 긁혔니 등 MZ 드립' },
  { id: 'flex', icon: '💸', name: '소비·텅장·월급·로또', short: '텅장·플렉스', color: '#fff0bd', desc: '월급 로그아웃, 내돈내산, 결제완료, 부자 되고 싶다' },
  { id: 'season', icon: '🎉', name: '기념일·계절·축하·파티', short: '기념·계절', color: '#f4e0ff', desc: '생일 축하, 연말연시, 명절, 벚꽃·폭염·군고구마 계절 인사' },
];

function pack(theme, rows) {
  return rows.map(([id, char, caption, note, face, pose, prop, fx, motion, keywords, best = false]) => ({
    id,
    theme,
    char,
    caption,
    note,
    face,
    pose,
    prop,
    fx,
    motion,
    keywords,
    best: Boolean(best),
  }));
}

// ============================================================================
// 1. 일상·인사·리액션 (daily: T001 ~ T030) — 추천 4종
// ============================================================================
const DAILY_ITEMS = pack('daily', [
  ['T001', 'gamja', '안녕하신감!', '아침·첫인사 만능 오프닝', 'happy', 'wave', 'none', 'sparkles', '양손 흔들며 통통 바운스', '안녕 인사 하이 오프닝', true],
  ['T002', 'gamja', '오키도키~', '부탁이나 약속 수락할 때', 'wink', 'point', 'thumbs_up', 'sparkles', '엄지 척 + 윙크 반짝', '오케이 알겠어 수락', true],
  ['T003', 'gamja', '에? 진짜?', '깜짝 놀라거나 되물을 때', 'shock', 'peek', 'none', 'question', '눈 휘둥그레 + 물음표 팝업', '진짜 놀람 의문 물음표'],
  ['T004', 'gamja', '감사합니당', '고마움을 정중·귀엽게 표현', 'happy', 'bow', 'flower', 'hearts', '90도 인사 + 꽃 들이밀기', '감사 고마워 땡큐'],
  ['T005', 'gamja', '잘 자요~', '밤 인사·취침 전 마무리', 'sleepy', 'lie', 'pillow', 'zzz', '베개 껴안고 눈 감으며 zzz', '잘자 굿나잇 취침'],

  ['T006', 'goguma', '하이루~!', '반갑게 등장하는 인싸 인사', 'biglaugh', 'hurray', 'none', 'confetti', '양팔 번쩍 점프 등장', '하이 안녕 반가워'],
  ['T007', 'goguma', '완전 인정!', '상대 말에 100% 동의할 때', 'determined', 'clap', 'none', 'exclamation', '박수 짝짝 + 끄덕임', '인정 동의 맞아'],
  ['T008', 'goguma', '잠만 기다려', '잠시 자리 비우거나 준비 중', 'sweat', 'run', 'phone', 'speed_lines', '허둥지둥 달려가는 모션', '잠깐 대기 기다려'],
  ['T009', 'goguma', '내가 해냄!', '작은 성공 자랑할 때', 'smug', 'flex', 'trophy', 'sparkles', '트로피 들고 으쓱으쓱', '성공 완료 자랑'],
  ['T010', 'goguma', '고구마 100개', '답답하거나 꽉 막힌 상황', 'blank', 'slump', 'none', 'gloom', '입 꾹 닫고 먹구름 둥둥', '답답 고구마 막힘'],

  ['T011', 'algamja', '응애 나 감자', '어리광·막내 모먼트', 'plead', 'stand', 'none', 'sparkles', '똘망똘망 깜빡이며 꼼지락', '응애 막내 애교', true],
  ['T012', 'algamja', '까꿍!', '대화방에 조용히 낄 때', 'happy', 'peek', 'none', 'hearts', '흙더미에서 쏙 올라옴', '까꿍 등장 안녕'],
  ['T013', 'algamja', '조아조아!', '신나서 껑충 뛸 때', 'sparkle', 'jump', 'none', 'music_notes', '제자리에서 콩콩 점프', '좋아 신남 오케이'],
  ['T014', 'algamja', '꾸벅...', '작고 귀여운 사과·부탁', 'shy', 'bow', 'bandaid', 'sweat_drop', '고개 숙여 눈치 살피기', '미안 사과 죄송'],
  ['T015', 'algamja', '물음표 백개', '무슨 말인지 하나도 모를 때', 'blank', 'stand', 'none', 'question', '고개 45도 갸우뚱', '모름 이해불가 뭐지'],

  ['T016', 'corn', '톡톡 등판!', '단톡방 입장 시 존재감 어필', 'wink', 'jump', 'sunglasses', 'sparkles', '선글라스 내리며 윙크', '등장 왔어 등판'],
  ['T017', 'corn', 'ㅋㅋㄹㅃㅃ', '웃겨서 뒤집어질 때', 'biglaugh', 'dance', 'none', 'music_notes', '배 잡고 데굴데굴 흔듦', '웃김 ㅋㅋ 폭소'],
  ['T018', 'corn', '레전드네ㄷㄷ', '엄청난 소식을 들었을 때', 'shock', 'hurray', 'megaphone', 'lightning', '입 벌리고 뒤로 벌러덩', '대박 레전드 놀람'],
  ['T019', 'corn', '바빠요 바빠', '연락 늦을 때 핑계(?)용', 'sweat', 'run', 'briefcase', 'speed_lines', '다리 풍차 돌리기 질주', '바쁨 정신없음'],
  ['T020', 'corn', '구경 중...', '남들 싸우거나 수다 떨 때 팝콘각', 'tease', 'peek', 'none', 'sparkles', '눈만 내밀고 좌우 두리번', '구경 팝콘 관전'],

  ['T021', 'chestnut', '오. 알겠음.', '짧고 쿨한 확인 답장', 'cool', 'crossed', 'none', 'none', '팔짱 끼고 딱 한 번 끄덕', '알겠음 확인 쿨함'],
  ['T022', 'chestnut', '이해 완료', '설명 듣고 깔끔히 납득', 'smug', 'point', 'none', 'sparkles', '안경 올리듯 손가락 까딱', '이해 납득 오케이'],
  ['T023', 'chestnut', '그건 좀...', '애매하거나 꺼려질 때 돌려서 거절', 'pout', 'stand', 'none', 'sweat_drop', '시선 피하며 손사래', '글쎄 애매 거절'],
  ['T024', 'chestnut', '별일 없지?', '오랜만에 안부 물을 때', 'happy', 'wave', 'coffee', 'none', '커피 들고 한 손 까딱', '안부 잘지내 뭐해'],
  ['T025', 'chestnut', '미안허이', '민망하지만 사과할 때', 'shy', 'scratch', 'none', 'sweat_drop', '뒤통수 긁적이며 머쓱', '미안 사과 ㅈㅅ'],

  ['T026', 'pumpkin', '다 잘될 거야', '따뜻하게 인사 건넬 때', 'happy', 'pat', 'clover', 'sparkles', '네잎클로버 흔들며 미소', '행운 인사 잘될거야'],
  ['T027', 'pumpkin', '안 돼. 돌아가.', '단호박 같은 철벽 거절', 'determined', 'crossed', 'flag', 'exclamation', '팔로 X자 긋고 단호 표정', '단호박 거절 안돼', true],
  ['T028', 'pumpkin', '천천히 가자', '조급해하는 친구 진정시킬 때', 'happy', 'stand', 'tea', 'hearts', '따뜻한 차 호호 불며 권함', '여유 힐링 진정'],
  ['T029', 'pumpkin', '잘 가시게~', '퇴장·배웅 인사', 'happy', 'wave', 'scarf', 'music_notes', '손 흔들며 스르르 퇴장', '잘가 바이 빠이'],
  ['T030', 'pumpkin', '오늘도 화이팅', '하루 시작 기분 좋은 인사', 'sparkle', 'hurray', 'none', 'sparkles', '두 팔 올려 햇살 받기', '화이팅 굿모닝 응원'],
]);

// ============================================================================
// 2. 직장인·출퇴근·야근 (work: T031 ~ T060) — 추천 4종
// ============================================================================
const WORK_ITEMS = pack('work', [
  ['T031', 'gamja', '출근... 실화?', '월요일 아침 현타 출근길', 'dead', 'slump', 'briefcase', 'gloom', '영혼 탈출하듯 흔들거림', '출근 월요일 현타'],
  ['T032', 'gamja', '칼퇴 기원', '5시 59분 시계 보며 기도', 'plead', 'pray', 'alarm', 'sparkles', '두 손 모으고 눈 반짝 기도', '칼퇴 퇴근 기도', true],
  ['T033', 'gamja', '노예 모드 ON', '업무 폭탄 떨어졌을 때', 'blank', 'stand', 'laptop', 'sweat_drop', '타자 미친 듯이 두드림', '일폭탄 야근 노트북'],
  ['T034', 'gamja', '점심 뭐 먹지', '11시 40분 최대 고민', 'drool', 'stand', 'none', 'question', '눈 반짝이며 고민 모드', '점심 메뉴 점메추'],
  ['T035', 'gamja', '퇴근이다!!', '업무 종료 해방의 함성', 'biglaugh', 'jump', 'briefcase', 'confetti', '가방 던지고 하늘로 점프', '퇴근 야호 해방', true],

  ['T036', 'goguma', '오늘도 야근', '불 꺼진 사무실 혼남각', 'cry', 'slump', 'laptop', 'tears_stream', '노트북 앞에서 눈물 뚝뚝', '야근 야근각 눈물'],
  ['T037', 'goguma', '아아 수혈 시급', '카페인 없이는 못 버팀', 'dizzy', 'stand', 'coffee', 'lightning', '커피 들이키며 눈 번쩍', '커피 아아 수혈 카페인', true],
  ['T038', 'goguma', '회의 또 해?', '끝없는 회의에 지친 직장인', 'pout', 'crossed', 'none', 'gloom', '팔짱 끼고 한숨 푹', '회의 미팅 지침'],
  ['T039', 'goguma', '월요병 도짐', '일요일 밤부터 아픈 병', 'melt', 'lie', 'blanket', 'gloom', '바닥에 녹아내리는 중', '월요병 일요일밤 우울'],
  ['T040', 'goguma', '연차 쓰고 싶다', '진심 어린 퇴사/휴가 소망', 'sparkle', 'pray', 'none', 'hearts', '휴양지 상상하며 눈 하트', '연차 휴가 쉬고싶다'],

  ['T041', 'algamja', '일하기 시러잉', '책상 밑에 숨고 싶을 때', 'sob', 'sob_floor', 'laptop', 'tears_stream', '바닥에 누워 발버둥', '일하기싫어 징징'],
  ['T042', 'algamja', '시키는 대로 함', '영혼 없는 신입사원 네네무새', 'blank', 'bow', 'none', 'sweat_drop', '로봇처럼 고개 끄덕끄덕', '네 알겠습니다 순응'],
  ['T043', 'algamja', '사수님 살려줘', '사고 치거나 막혔을 때 SOS', 'shock', 'pray', 'phone', 'exclamation', '손 덜덜 떨며 구조 요청', '살려줘 SOS 헬프'],
  ['T044', 'algamja', '조퇴 마렵다', '점심 먹고 집 가고 싶음', 'sleepy', 'peek', 'briefcase', 'zzz', '눈 반 감고 가방 챙기는 시늉', '조퇴 집가고싶다'],
  ['T045', 'algamja', '내일 휴일이지?', '빨간 날만 기다리는 영혼', 'happy', 'dance', 'flag', 'confetti', '달력 보고 신나서 덩실덩실', '휴일 공휴일 빨간날'],

  ['T046', 'corn', '금요일이다!!', '불금 텐션 폭발 직전', 'biglaugh', 'dance', 'party_hat', 'confetti', '온몸 흔들며 탬버린 댄스', '금요일 불금 신남'],
  ['T047', 'corn', '수정 또 수정?', '클라이언트/상사 무한 피드백', 'furious', 'stand', 'laptop', 'anger_vein', '머리 위 힘줄 핏대 솟음', '수정 피드백 야근각'],
  ['T048', 'corn', '메일 확인요~', '업무 핑퐁 날릴 때 젠틀하게', 'wink', 'point', 'laptop', 'sparkles', '손가락 톡 튕기며 전송', '메일 확인 업무'],
  ['T049', 'corn', '회식... 도망쳐', '갑작스러운 회식 소집 회피', 'shock', 'run', 'none', 'speed_lines', '빛의 속도로 탈주 모션', '회식 도망 탈출'],
  ['T050', 'corn', '인수인계 완료', '휴가 전 깔끔한 업무 정리', 'cool', 'hurray', 'none', 'sparkles', '선글라스 쓰고 여유 퇴장', '휴가 인수인계 완료'],

  ['T051', 'chestnut', '네... 확인했슴다', '답정너 상사에게 영혼 없는 대답', 'blank', 'crossed', 'none', 'none', '무표정으로 엄지 하나만 올림', '네 확인 영혼없음'],
  ['T052', 'chestnut', '퇴사 마렵다', '가슴 속 사직서 만지작', 'determined', 'stand', 'briefcase', 'fire', '가방 꽉 쥐고 눈빛 이글이글', '퇴사 사직서 빡침', true],
  ['T053', 'chestnut', '일정 빡빡함', '바쁘니까 건들지 말라는 경고', 'angry', 'point', 'alarm', 'anger_vein', '시계 가리키며 눈썹 찡긋', '바쁨 일정 마감'],
  ['T054', 'chestnut', '내 업무 아닌데', '책임 떠넘기기 방어용', 'smug', 'crossed', 'none', 'question', '팔짱 끼고 고개 돌림', '내일아님 선긋기'],
  ['T055', 'chestnut', '재택 최고야', '집에서 편하게 일하는 행복', 'happy', 'lie', 'laptop', 'hearts', '이불 덮고 노트북 톡톡', '재택근무 집최고'],

  ['T056', 'pumpkin', '오늘도 수고!', '퇴근 후 팀원·친구 격려', 'happy', 'pat', 'tea', 'sparkles', '어깨 토닥이며 미소', '수고했어 고생 퇴근'],
  ['T057', 'pumpkin', '숨 좀 쉬자', '잠깐 쉬어가는 티타임 제안', 'shy', 'stand', 'coffee', 'hearts', '컵 들고 천천히 한 모금', '휴식 티타임 쉬자'],
  ['T058', 'pumpkin', '월급날까지 D-?', '월급 기다리며 버티는 중', 'plead', 'pray', 'money', 'sweat_drop', '달력 넘기며 간절히 기도', '월급날 기다림'],
  ['T059', 'pumpkin', '집에 가고파', '외근·출장 중 귀가 본능', 'melt', 'slump', 'umbrella', 'gloom', '축 처져 집 방향 바라봄', '집가고싶다 외근'],
  ['T060', 'pumpkin', '주말 순삭됨', '눈 감았다 뜨니 월요일', 'shock', 'sob_floor', 'alarm', 'lightning', '시계 보고 충격받아 주저앉음', '주말순삭 일요일'],
]);

// ============================================================================
// 3. 연애·썸·애교·주접 (love: T061 ~ T090) — 추천 3종
// ============================================================================
const LOVE_ITEMS = pack('love', [
  ['T061', 'gamja', '보고 싶엉', '연인·친구에게 그리움 표현', 'plead', 'hug', 'heart_big', 'hearts', '큰 하트 안고 흔들흔들', '보고싶어 그리움 사랑', true],
  ['T062', 'gamja', '내 마음 받아줘', '하트 폭탄 투척', 'shy', 'bow', 'heart_big', 'hearts', '두 손으로 하트 쑥 내밈', '고백 하트 사랑해'],
  ['T063', 'gamja', '심쿵했잖아!', '설레는 말 들었을 때', 'heart_eyes', 'jump', 'none', 'hearts', '가슴 부여잡고 두근두근', '심쿵 설렘 썸'],
  ['T064', 'gamja', '우리 찰떡궁합', '호흡이 딱 맞을 때', 'happy', 'hug', 'clover', 'sparkles', '볼 비비듯 포근한 모션', '궁합 찰떡 케미'],
  ['T065', 'gamja', '삐졌음 흥', '귀엽게 토라졌을 때', 'pout', 'crossed', 'none', 'blush_steam', '볼 부풀리고 고개 휙 돌림', '삐짐 흥 토라짐'],

  ['T066', 'goguma', '사랑해쪽쪽', '애정 표현 풀파워', 'heart_eyes', 'hurray', 'heart_big', 'hearts', '하트 퐁퐁 쏘아 올림', '사랑해 뽀뽀 하트', true],
  ['T067', 'goguma', '오늘도 예쁘네', '연인·최애 칭찬 주접', 'sparkle', 'point', 'flower', 'sparkles', '꽃다발 내밀며 반짝 눈빛', '예쁘다 잘생겼다 주접'],
  ['T068', 'goguma', '답장 기다림...', '썸남/썸녀 톡 기다릴 때', 'plead', 'peek', 'phone', 'hearts', '폰 화면만 하염없이 쳐다봄', '답장 기다림 썸'],
  ['T069', 'goguma', '너밖에 없어', '달달한 애정 고백', 'shy', 'hug', 'none', 'blush_steam', '수줍게 볼 붉히며 꼬옥', '너뿐이야 고백'],
  ['T070', 'goguma', '질투 난단 말야', '다른 얘기할 때 귀여운 질투', 'pout', 'stand', 'none', 'anger_vein', '입 삐죽 내밀고 발 동동', '질투 삐짐 귀여움'],

  ['T071', 'algamja', '안아줘잉', '팔 벌리고 애교 부릴 때', 'plead', 'hug', 'none', 'hearts', '두 팔 활짝 벌려 아장아장', '안아줘 애교 포옹', true],
  ['T072', 'algamja', '부끄부끄', '칭찬이나 고백 들었을 때', 'shy', 'peek', 'none', 'blush_steam', '양손으로 볼 가리고 꼬물꼬물', '부끄러움 수줍'],
  ['T073', 'algamja', '나 예뻐?', '뻔뻔하고 귀여운 확인 질문', 'wink', 'dance', 'flower', 'sparkles', '머리 위 꽃 꽂고 갸우뚱', '나예뻐 귀여움 애교'],
  ['T074', 'algamja', '데이트 가자!', '신나게 놀러 가자고 조를 때', 'sparkle', 'jump', 'gift', 'music_notes', '들썩들썩 엉덩이 춤', '데이트 놀자 외출'],
  ['T075', 'algamja', '서운해 힝', '연락 뜸할 때 찡찡', 'cry', 'slump', 'none', 'tears_stream', '눈물 그렁그렁 고개 숙임', '서운해 힝 슬픔'],

  ['T076', 'corn', '너 내꺼야!', '적극적인 플러팅·박력', 'cool', 'point', 'heart_big', 'hearts', '손가락 콕 찍으며 박력 윙크', '내꺼 플러팅 고백'],
  ['T077', 'corn', '오늘 밤 주인공', '상대 기분 최고로 띄워줄 때', 'biglaugh', 'hurray', 'crown', 'confetti', '왕관 씌워주는 세리머니', '주인공 최고 주접'],
  ['T078', 'corn', '썸 탄다 썸!', '두근거리는 분위기 포착', 'tease', 'dance', 'none', 'hearts', '어깨 들썩이며 놀리는 표정', '썸 연애 두근'],
  ['T079', 'corn', '주접 폭발중', '주체 안 되는 팬심/애정', 'heart_eyes', 'hurray', 'megaphone', 'sparkles', '확성기로 사랑 외침', '주접 최애 덕질'],
  ['T080', 'corn', '먼저 자지 마!', '밤새 카톡하고 싶을 때', 'plead', 'wave', 'phone', 'exclamation', '손 흔들며 눈 크게 뜸', '자지마 밤샘 카톡'],

  ['T081', 'chestnut', '흥, 주긴 줌', '츤데레식 선물·사랑 전달', 'shy', 'stand', 'gift', 'blush_steam', '고개 돌린 채 선물 툭 내밈', '츤데레 선물 줄게'],
  ['T082', 'chestnut', '조심해서 가', '무심한 듯 다정한 배려', 'cool', 'wave', 'umbrella', 'none', '한 손 주머니 넣고 손 흔듦', '조심해 잘가 다정'],
  ['T083', 'chestnut', '생각나서 삼', '길 가다 네 생각나서 샀다 시전', 'shy', 'stand', 'cake', 'hearts', '볼 살짝 빨개지며 케이크 내밈', '선물 생각났어'],
  ['T084', 'chestnut', '나만 믿어', '든든하게 지켜줄 때', 'determined', 'flex', 'none', 'sparkles', '가슴 탕 치며 자신감 표정', '믿어 든든함'],
  ['T085', 'chestnut', '설레지 마라...', '심장 뛰는 거 들키기 싫을 때', 'shy', 'crossed', 'none', 'blush_steam', '눈 피하며 귀까지 빨개짐', '설렘 츤데레 부끄'],

  ['T086', 'pumpkin', '언제나 네 편', '무조건적인 지지와 애정', 'happy', 'hug', 'heart_big', 'hearts', '포근하게 감싸 안는 포즈', '네편 사랑 위로'],
  ['T087', 'pumpkin', '푹 빠졌네~', '사랑에 빠진 표정', 'heart_eyes', 'melt', 'tea', 'hearts', '따뜻하게 녹아내리는 미소', '반함 푹빠짐'],
  ['T088', 'pumpkin', '꽃길만 걷자', '좋은 날 함께 기원', 'sparkle', 'pat', 'flower', 'sparkles', '꽃잎 흩날리며 미소', '꽃길 축복 사랑'],
  ['T089', 'pumpkin', '고마워 내사랑', '진심 담긴 감사 표현', 'happy', 'bow', 'heart_big', 'hearts', '두 손 모으고 눈웃음', '고마워 사랑해'],
  ['T090', 'pumpkin', '오늘 꿈에 나와', '달달한 잘자 인사', 'wink', 'lie', 'pillow', 'hearts', '구름 베개 위에서 손 하트', '꿈에나와 잘자'],
]);

// ============================================================================
// 4. 응원·위로·칭찬·토닥 (cheer: T091 ~ T120) — 추천 3종
// ============================================================================
const CHEER_ITEMS = pack('cheer', [
  ['T091', 'gamja', '토닥토닥...', '지친 친구 위로해 줄 때', 'happy', 'pat', 'none', 'hearts', '작은 손으로 머리 쓰담쓰담', '토닥토닥 위로 힘내', true],
  ['T092', 'gamja', '최고야 최고!', '칭찬 아끼지 않을 때', 'sparkle', 'point', 'thumbs_up', 'sparkles', '엄지 쌍따봉 날림', '최고 굿 칭찬 따봉', true],
  ['T093', 'gamja', '합격 가즈아!', '시험·면접 앞둔 지인 응원', 'determined', 'hurray', 'clover', 'fire', '클로버 들고 주먹 불끈', '합격 응원 시험 면접'],
  ['T094', 'gamja', '너답게 해!', '긴장한 상대에게 용기 주기', 'wink', 'flex', 'none', 'sparkles', '자신감 넘치는 미소 끄덕', '용기 응원 화이팅'],
  ['T095', 'gamja', '오늘 고생함', '하루 끝 따뜻한 한마디', 'shy', 'bow', 'tea', 'hearts', '따뜻한 차 건네며 인사', '고생했어 수고 위로'],

  ['T096', 'goguma', '폼 미쳤다!!', '상대의 실력에 감탄할 때', 'biglaugh', 'hurray', 'trophy', 'fire', '박수 치며 불꽃 오라', '폼미쳤다 대박 칭찬'],
  ['T097', 'goguma', '울지 마 바보', '우는 친구 달래줄 때', 'plead', 'hug', 'bandaid', 'hearts', '손수건 내밀며 꼭 안아줌', '울지마 위로 달램'],
  ['T098', 'goguma', '네가 1등이야', '결과 상관없이 최고라고 해줄 때', 'sparkle', 'point', 'crown', 'sparkles', '금메달/왕관 씌워주기', '1등 최고 응원'],
  ['T099', 'goguma', '기운 내자!', '으쌰으쌰 에너지 불어넣기', 'determined', 'jump', 'megaphone', 'lightning', '점프하며 응원 구호', '기운내 화이팅'],
  ['T100', 'goguma', '별거 아냐!', '실수 자책하는 친구에게', 'wink', 'wave', 'none', 'sparkles', '손 가볍게 저으며 쿨한 미소', '괜찮아 별거아냐'],

  ['T101', 'algamja', '화이팅구리!', '귀엽고 뽀짝한 응원', 'sparkle', 'hurray', 'flag', 'sparkles', '깃발 흔들며 콩콩 점프', '화이팅 응원 귀염', true],
  ['T102', 'algamja', '박수 짝짝짝', '작은 성취도 크게 축하', 'happy', 'clap', 'none', 'confetti', '작은 손으로 열심히 박수', '박수 축하 대단해'],
  ['T103', 'algamja', '반창고 호~', '마음 다친 친구 치료해 주기', 'plead', 'pat', 'bandaid', 'hearts', '반창고 붙여주고 호~ 불기', '아프지마 위로 치료'],
  ['T104', 'algamja', '엄청 대단해!', '눈 반짝이며 감탄', 'biglaugh', 'jump', 'none', 'sparkles', '별빛 눈동자로 방방 뜀', '대단해 짱 존경'],
  ['T105', 'algamja', '행운 뿜뿜!', '좋은 일 생기라고 축복', 'happy', 'dance', 'clover', 'sparkles', '클로버 가루 뿌리며 춤춤', '행운 럭키 응원'],

  ['T106', 'corn', '할 수 있다!', '열정적인 응원단장 모드', 'determined', 'hurray', 'megaphone', 'fire', '확성기 대고 열혈 외침', '할수있다 응원 열정'],
  ['T107', 'corn', '갓생 인정!', '부지런히 사는 친구 칭찬', 'cool', 'point', 'thumbs_up', 'sparkles', '엄지 척 + 박수 갈채', '갓생 칭찬 부지런'],
  ['T108', 'corn', '멘탈 챙겨!', '흔들리는 멘탈 잡아줄 때', 'determined', 'flex', 'none', 'lightning', '양손으로 꽉 잡아주는 모션', '멘탈 잡자 힘내'],
  ['T109', 'corn', '레벨업 축하!', '승진·합격·성장 축하', 'biglaugh', 'jump', 'trophy', 'confetti', '폭죽 터지며 레벨업 점프', '축하 성장 레벨업'],
  ['T110', 'corn', '천재만재네', '아이디어·센스 극찬할 때', 'sparkle', 'clap', 'none', 'exclamation', '무릎 탁 치며 감탄', '천재 센스 칭찬'],

  ['T111', 'chestnut', '좀 치네?', '츤데레식 최고 칭찬', 'smug', 'crossed', 'thumbs_up', 'sparkles', '입꼬리 씨익 올리며 엄지', '좀치네 칭찬 츤데레'],
  ['T112', 'chestnut', '무리는 금물', '일 중독 친구 걱정해 줄 때', 'pout', 'stand', 'tea', 'none', '따뜻한 차 툭 내려놓기', '건강챙겨 걱정 무리금지'],
  ['T113', 'chestnut', '괜찮아, 임마', '담백한 위로가 필요할 때', 'cool', 'pat', 'none', 'none', '어깨 한 번 툭 치고 감', '괜찮아 위로 담백'],
  ['T114', 'chestnut', '너만 믿는다', '든든한 동료에게 믿음 표현', 'determined', 'point', 'none', 'sparkles', '손가락 콕 가리키며 끄덕', '믿는다 화이팅'],
  ['T115', 'chestnut', '끝까지 가보자', '포기하려 할 때 붙잡아 줌', 'determined', 'stand', 'flag', 'fire', '깃발 꽂고 결연한 눈빛', '끝까지 화이팅'],

  ['T116', 'pumpkin', '푹 쉬어도 돼', '죄책감 없이 쉬라고 위로', 'happy', 'lie', 'blanket', 'hearts', '담요 덮어주는 따뜻한 손길', '휴식 괜찮아 위로'],
  ['T117', 'pumpkin', '넘어져도 괜찮아', '실패 후 다시 일어설 용기', 'shy', 'pat', 'clover', 'sparkles', '손 내밀어 일으켜 세워줌', '실패 위로 다시'],
  ['T118', 'pumpkin', '존버는 승리해', '오래 버틴 친구 격려', 'determined', 'pray', 'trophy', 'fire', '두 손 모으고 묵묵히 버팀', '존버 승리 응원'],
  ['T119', 'pumpkin', '네 잘못 아냐', '자책하는 마음 달래주기', 'plead', 'hug', 'none', 'hearts', '고개 저으며 꼭 안아줌', '네잘못아냐 위로'],
  ['T120', 'pumpkin', '오늘의 MVP', '오늘 가장 빛난 사람에게', 'sparkle', 'bow', 'crown', 'confetti', '왕관 건네며 존경 표함', 'MVP 칭찬 최고'],
]);

// ============================================================================
// 5. 빡침·억울·팩폭·극대노 (anger: T121 ~ T150) — 추천 3종
// ============================================================================
const ANGER_ITEMS = pack('anger', [
  ['T121', 'gamja', '킹받네 진짜', '은근히 약 오르고 열받을 때', 'angry', 'stand', 'none', 'anger_vein', '이마에 핏대 띠용 + 부들부들', '킹받네 화남 열받음', true],
  ['T122', 'gamja', '억울해 죽음', '내 잘못 아닌데 뒤집어썼을 때', 'cry', 'sob_floor', 'none', 'tears_stream', '바닥 치며 억울 호소', '억울함 눈물 호소'],
  ['T123', 'gamja', '참을 인 3번', '화나지만 꾹 참고 있는 중', 'blank', 'pray', 'none', 'anger_vein', '부들부들 떨며 눈 감음', '참을인 인내 참자'],
  ['T124', 'gamja', '상 엎어버려', '한계 돌파 직전 극대노', 'furious', 'flex', 'table_flip', 'fire', '밥상 뒤집는 파워 액션', '상엎기 극대노 분노'],
  ['T125', 'gamja', '말을 말자...', '대화가 안 통해서 포기', 'dead', 'crossed', 'none', 'gloom', '입 지퍼 닫고 고개 돌림', '할말하않 포기 답답'],

  ['T126', 'goguma', '극대노 모드', '머리 끝까지 화났을 때', 'furious', 'hurray', 'none', 'fire', '온몸에 불길 활활 타오름', '극대노 빡침 불꽃', true],
  ['T127', 'goguma', '어쩌라고요', '시비 거는 상대에게 쿨 팩폭', 'smug', 'crossed', 'none', 'anger_vein', '고개 삐딱하게 쳐다봄', '어쩌라고 팩폭 시크'],
  ['T128', 'goguma', '장난 지금 나랑?', '어이없는 소리 들었을 때', 'angry', 'point', 'none', 'lightning', '손가락으로 딱 찌르며 정색', '어이없음 장난해'],
  ['T129', 'goguma', '그만 좀 해!', '눈치 없이 굴 때 경고', 'furious', 'stand', 'megaphone', 'exclamation', '확성기 대고 사자후', '그만해 경고 짜증'],
  ['T130', 'goguma', '기분 잡쳤어', '좋던 기분 확 깨졌을 때', 'pout', 'slump', 'none', 'gloom', '먹구름 아래 축 처짐', '짜증 기분망침'],

  ['T131', 'algamja', '왜 나한테만!', '막내 서러움 폭발', 'sob', 'sob_floor', 'none', 'tears_stream', '발 동동 구르며 닭똥 같은 눈물', '서러움 억울 징징'],
  ['T132', 'algamja', '씩씩... 화남', '작지만 나름대로 화낸 모습', 'angry', 'stand', 'none', 'blush_steam', '콧김 씩씩 뿜으며 주먹 꽉', '화남 귀여운분노 씩씩'],
  ['T133', 'algamja', '아 진짜 시러!', '싫은 건 확실히 싫다고 함', 'pout', 'run', 'none', 'exclamation', '팔 흔들며 도망감', '싫어 거절 도망'],
  ['T134', 'algamja', '때찌때찌!', '장난스럽게 응징할 때', 'tease', 'point', 'none', 'anger_vein', '작은 주먹으로 톡톡 때림', '때찌 응징 장난'],
  ['T135', 'algamja', '속상해잉...', '마음 상해서 풀 죽었을 때', 'cry', 'peek', 'none', 'tears_stream', '구석에 쭈그려 앉음', '속상 서운 눈물'],

  ['T136', 'corn', '이건 아니지!!', '부당함에 목소리 높일 때', 'furious', 'hurray', 'flag', 'exclamation', '깃발 흔들며 강력 항의', '이건아니지 항의 억울'],
  ['T137', 'corn', '정신 차려!', '헛소리하는 친구 일침', 'determined', 'point', 'fan', 'lightning', '부채로 탁 치듯 팩폭', '정신차려 팩폭 일침'],
  ['T138', 'corn', '뚝배기 조심해', '장난 섞인 살벌한 경고', 'tease', 'flex', 'none', 'fire', '웃는 얼굴로 주먹 불끈', '경고 살벌 장난'],
  ['T139', 'corn', '하... 현타온다', '어처구니없어 말문이 막힘', 'dead', 'slump', 'none', 'gloom', '이마 짚고 고개 푹 숙임', '현타 어이없음'],
  ['T140', 'corn', '팝콘 튀겨진다', '화나서 머리 터지기 직전', 'furious', 'jump', 'none', 'fire', '부글부글 끓다가 펑!', '열폭 빡침 폭발'],

  ['T141', 'chestnut', '팩폭 들어간다', '현실 직시 시켜주는 촌철살인', 'smug', 'point', 'none', 'lightning', '손가락 튕기며 번개 일격', '팩폭 사이다 팩트', true],
  ['T142', 'chestnut', '어이 상실함', '이해 불가 행동 목격', 'blank', 'stand', 'none', 'sweat_drop', '초점 잃은 눈으로 정적', '어이상실 무표정'],
  ['T143', 'chestnut', '관심 끄세요', '쓸데없는 오지랖 차단', 'cool', 'crossed', 'none', 'none', '선글라스 쓰고 고개 돌림', '차단 노관심 쿨함'],
  ['T144', 'chestnut', '그 입 다물라', '스포일러·헛소리 원천 봉쇄', 'angry', 'point', 'none', 'exclamation', '입술에 손가락 X자', '조용 닥쳐 스포금지'],
  ['T145', 'chestnut', '한숨만 나온다', '답 없는 상황에 깊은 한숨', 'dead', 'slump', 'none', 'sweat_drop', '어깨 축 늘어뜨림', '한숨 답답 지침'],

  ['T146', 'pumpkin', '선을 넘었네', '선 넘은 행동에 정색', 'determined', 'stand', 'flag', 'anger_vein', '바닥에 딱 선 긋는 모션', '선넘네 정색 경고'],
  ['T147', 'pumpkin', '그만 징징대', '투정 그만 부리라고 단호하게', 'pout', 'crossed', 'none', 'none', '팔짱 끼고 지그시 바라봄', '단호 잔소리 그만'],
  ['T148', 'pumpkin', '할 말은 많지만', '참아주지만 속은 부글부글', 'blank', 'stand', 'tea', 'anger_vein', '차 마시며 이마 핏대', '할많하않 인내'],
  ['T149', 'pumpkin', '복수할 거야', '소심하지만 끝까지 기억함', 'smug', 'peek', 'none', 'fire', '어둠 속에서 눈만 번뜩', '복수 기억 소심'],
  ['T150', 'pumpkin', '절교 각이다', '장난 섞인 최후통첩', 'angry', 'wave', 'none', 'lightning', '뒤돌아서 손 흔듦', '절교 단호 경고'],
]);

// ============================================================================
// 6. 집순이·귀차니즘·방전 (lazy: T151 ~ T180) — 추천 3종
// ============================================================================
const LAZY_ITEMS = pack('lazy', [
  ['T151', 'gamja', '배터리 1%', '체력·멘탈 완전 방전', 'dead', 'slump', 'battery_low', 'gloom', '빨간 배터리 깜빡이며 뻗음', '방전 피곤 배터리 체력', true],
  ['T152', 'gamja', '이불 밖 위험', '외출 약속 취소하고 싶을 때', 'sleepy', 'lie', 'blanket', 'zzz', '이불 돌돌 말고 눈만 빼꼼', '집순이 이불밖위험 집최고', true],
  ['T153', 'gamja', '아무것도 안함', '생산성 제로 선언', 'blank', 'lie', 'pillow', 'none', '대자로 누워 눈만 깜빡', '멍때림 휴식 아무것도'],
  ['T154', 'gamja', '움직이기 싫어', '손가락 하나 까딱하기 귀찮음', 'melt', 'slump', 'none', 'gloom', '액체처럼 바닥에 퍼짐', '귀찮 움직이기싫어'],
  ['T155', 'gamja', '씻기 귀찮...', '외출 전/자기 전 최대 난관', 'dizzy', 'stand', 'none', 'sweat_drop', '비몽사몽 흐물흐물', '귀찮아 씻기 귀차니즘'],

  ['T156', 'goguma', '나가기 싫어잉', '약속 1시간 전 집순이 발동', 'plead', 'lie', 'blanket', 'tears_stream', '이불 꽉 붙잡고 매달림', '집순이 약속 귀찮'],
  ['T157', 'goguma', '졸려 죽겠음', '눈꺼풀 천근만근', 'sleepy', 'slump', 'coffee', 'zzz', '고개 꾸벅꾸벅 조는 중', '졸림 수면 부족 잠'],
  ['T158', 'goguma', '내일로 미룸', '오늘 할 일 내일의 나에게 토스', 'wink', 'lie', 'none', 'sparkles', '손 흔들며 여유롭게 누움', '미루기 내일 귀찮'],
  ['T159', 'goguma', '폰만 보는 중', '유튜브·릴스 보며 시간 삭제', 'blank', 'lie', 'phone', 'none', '옆으로 누워 폰 스크롤', '폰 중독 뒹굴뒹굴'],
  ['T160', 'goguma', '영혼 가출함', '과도한 일정 후 멍해짐', 'dizzy', 'stand', 'none', 'gloom', '혼이 위로 둥실 떠다님', '영혼탈출 멍 피곤'],

  ['T161', 'algamja', '집이 최고야!', '외출 후 귀가하자마자 행복', 'happy', 'jump', 'blanket', 'hearts', '이불 속으로 다이빙', '집최고 귀가 행복', true],
  ['T162', 'algamja', '다섯분만 더...', '아침 알람 끄고 밍기적', 'sleepy', 'lie', 'alarm', 'zzz', '알람 시계 끄며 눈 못 뜸', '아침 알람 늦잠 5분만'],
  ['T163', 'algamja', '굴러다니는 중', '주말 내내 방바닥과 하나 됨', 'happy', 'lie', 'pillow', 'music_notes', '데굴데굴 좌우로 구름', '주말 뒹굴 데굴'],
  ['T164', 'algamja', '기력 0.1%', '물 마시러 가기도 귀찮음', 'dead', 'sob_floor', 'battery_low', 'sweat_drop', '바닥에 납작 엎드림', '기력없음 피곤 방전'],
  ['T165', 'algamja', '코 자는 중', '낮잠·꿀잠 타임', 'sleepy', 'lie', 'blanket', 'zzz', '코 방울 둥실 커졌다 작아짐', '낮잠 꿀잠 수면'],

  ['T166', 'corn', '집콕 파티다!', '혼자 노는 게 제일 재밌음', 'biglaugh', 'dance', 'gamepad', 'music_notes', '게임기 들고 방구석 댄스', '집콕 게임 혼놀'],
  ['T167', 'corn', '누가 좀 대신', '배달 받기·불 끄기 귀찮을 때', 'plead', 'point', 'none', 'sweat_drop', '누워서 손가락만 까딱', '귀찮아 대신해줘'],
  ['T168', 'corn', '주말 삭제됨', '잠만 자다 끝난 주말', 'shock', 'lie', 'alarm', 'exclamation', '이불 속에서 벌떡 놀람', '주말순삭 늦잠'],
  ['T169', 'corn', '눈이 안 떠져', '잠이 덜 깬 비몽사몽 상태', 'sleepy', 'stand', 'coffee', 'zzz', '비틀비틀 걸어감', '비몽사몽 졸려'],
  ['T170', 'corn', '충전 필요해', '사람 만나서 기 빨렸을 때', 'dizzy', 'slump', 'battery_low', 'lightning', '콘센트 찾는 듯 휘청', '기빨림 충전 내향인'],

  ['T171', 'chestnut', '부르지 마셈', '주말 연락 사절 선언', 'cool', 'lie', 'pillow', 'none', '선글라스 끼고 누워 손 저음', '연락사절 집순이 방해금지'],
  ['T172', 'chestnut', '이미 누웠음', '늦었으니 부르지 말라는 뜻', 'smug', 'lie', 'pillow', 'none', '베개 베고 팔짱 낌', '이미누움 외출불가'],
  ['T173', 'chestnut', '멍... 때림', '아무 생각 없는 무념무상', 'blank', 'stand', 'none', 'none', '정지화면처럼 미동 없음', '멍때림 무념무상'],
  ['T174', 'chestnut', '비 와서 패스', '날씨 핑계로 외출 취소', 'happy', 'peek', 'umbrella', 'music_notes', '창밖 비 보며 은근히 미소', '비와서 취소 집콕'],
  ['T175', 'chestnut', '할 일 산더미', '누워 있지만 마음은 무거움', 'sweat', 'lie', 'laptop', 'gloom', '노트북 옆에 두고 외면', '할일 산더미 미룸'],

  ['T176', 'pumpkin', '오늘 쉼표 날', '스스로에게 주는 휴식 허락', 'happy', 'lie', 'tea', 'hearts', '따뜻한 차 옆에 두고 휴식', '휴식 힐링 쉼표'],
  ['T177', 'pumpkin', '잠깐 눈 감음', '5분만 눈 붙인다는 게 3시간', 'sleepy', 'stand', 'blanket', 'zzz', '서서 살짝 조는 중', '졸음 잠깐 쉼'],
  ['T178', 'pumpkin', '내면의 평화', '귀찮음마저 초월한 해탈', 'happy', 'pray', 'none', 'sparkles', '연꽃 자세처럼 평온함', '해탈 평화 여유'],
  ['T179', 'pumpkin', '겨울잠 모드', '이불 속 동면 시작', 'sleepy', 'lie', 'scarf', 'zzz', '목도리·이불 꽁꽁 싸맴', '겨울잠 동면 추위'],
  ['T180', 'pumpkin', '충전 100%!', '푹 자고 개운하게 부활', 'sparkle', 'hurray', 'none', 'sparkles', '기지개 쫙 펴며 활짝 웃음', '충전완료 개운 부활'],
]);

// ============================================================================
// 7. 먹방·야식·카페·다이어트 (food: T181 ~ T210) — 추천 3종
// ============================================================================
const FOOD_ITEMS = pack('food', [
  ['T181', 'gamja', '오늘 치킨각!', '치킨 땡길 때 카톡 소환용', 'drool', 'hurray', 'chicken', 'sparkles', '닭다리 흔들며 침 꼴깍', '치킨 야식 배고파 먹방', true],
  ['T182', 'gamja', '다이어트 내일', '맛있는 거 앞 무너진 다짐', 'wink', 'dance', 'cake', 'hearts', '케이크 들고 행복하게 흔듦', '다이어트 내일부터 치팅'],
  ['T183', 'gamja', '배고파 꼬르륵', '식사 시간 다가올 때', 'plead', 'slump', 'none', 'sweat_drop', '배 부여잡고 꼬르륵', '배고파 밥줘 공복'],
  ['T184', 'gamja', '감튀 시킬래?', '감자의 동족(?) 추천 유혹', 'tease', 'point', 'none', 'sparkles', '눈 찡긋하며 손짓', '감자튀김 야식 간식'],
  ['T185', 'gamja', '배불러 꺼억', '과식 후 행복한 배 두드림', 'happy', 'lie', 'none', 'hearts', '배 볼록 내밀고 누움', '배불러 과식 만족'],

  ['T186', 'goguma', '군고구마 타임', '따끈따끈 간식 유혹', 'drool', 'hug', 'roasted', 'hearts', '군고구마 호호 불며 먹기', '군고구마 간식 겨울'],
  ['T187', 'goguma', '카페인 충전!', '식후 커피 수혈 필수', 'sparkle', 'stand', 'coffee', 'sparkles', '아아 빨대 물고 행복', '커피 카페 아아 디저트', true],
  ['T188', 'goguma', '야식 참는 중', '밤 11시 식욕과의 사투', 'cry', 'pray', 'ramen', 'tears_stream', '라면 상상하며 두 손 꽉', '야식 참기 다이어트'],
  ['T189', 'goguma', '마라탕 땡겨', '매콤 얼얼한 국물 소환', 'heart_eyes', 'jump', 'ramen', 'fire', '입맛 다시며 눈 반짝', '마라탕 라면 야식'],
  ['T190', 'goguma', '디저트 배 따로', '밥 배랑 후식 배는 분리됨', 'smug', 'point', 'cake', 'hearts', '당당하게 케이크 한 조각', '디저트 케이크 후식'],

  ['T191', 'algamja', '밥 주세용~', '배고파서 숟가락 대기', 'plead', 'stand', 'none', 'sparkles', '입 크게 벌리고 대기', '밥줘 배고파 식사'],
  ['T192', 'algamja', '한 입만!!', '친구 음식 탐낼 때 필살기', 'sparkle', 'peek', 'chicken', 'hearts', '초롱초롱 눈빛으로 다가감', '한입만 뺏어먹기 애교', true],
  ['T193', 'algamja', '옴뇸뇸 맛있어', '최애 음식 먹을 때 행복', 'happy', 'dance', 'cake', 'hearts', '양볼 빵빵하게 오물오물', '맛있어 옴뇸뇸 냠냠'],
  ['T194', 'algamja', '살 쪘나봐...', '체중계 올라간 뒤 충격', 'shock', 'slump', 'none', 'sweat_drop', '볼 만져보며 화들짝', '체중계 살찜 다이어트'],
  ['T195', 'algamja', '물 마셔야지', '물 2L 마시기 챌린지', 'happy', 'stand', 'tea', 'sparkles', '물컵 두 손으로 꼭 쥐고 마심', '물마시기 건강 수분'],

  ['T196', 'corn', '팝콘 각이네', '영화·수다·먹방 다 OK', 'biglaugh', 'hurray', 'none', 'confetti', '알갱이 통통 튀는 모션', '팝콘 간식 먹방'],
  ['T197', 'corn', '라면 물 올려!', '야식 결론은 결국 라면', 'determined', 'point', 'ramen', 'fire', '냄비 가리키며 진지한 선언', '라면 야식 한강라면'],
  ['T198', 'corn', '맛집 찾았다!', '찐 맛집 발견했을 때 공유', 'sparkle', 'wave', 'thumbs_up', 'sparkles', '손짓하며 빨리 오라고 부름', '맛집 추천 존맛'],
  ['T199', 'corn', 'JMT 존맛탱!', '눈 번쩍 뜨이는 맛', 'heart_eyes', 'jump', 'chicken', 'exclamation', '하늘 날아갈 듯 감동', '존맛 JMT 맛있어'],
  ['T200', 'corn', '배달 오는 중', '문 앞만 바라보는 설렘', 'happy', 'peek', 'phone', 'music_notes', '배달앱 보며 엉덩이 들썩', '배달 설렘 기다림'],

  ['T201', 'chestnut', '밥 먹었냐', '한국인 최고 안부 인사', 'cool', 'stand', 'none', 'none', '무심하게 툭 던지는 말투', '밥먹었냐 식사 안부'],
  ['T202', 'chestnut', '칼로리 0임', '맛있게 먹으면 0칼로리 논리', 'smug', 'crossed', 'chicken', 'sparkles', '당당하게 고개 끄덕', '0칼로리 다이어트 합리화'],
  ['T203', 'chestnut', '야식은 죄다', '하지만 시키는 중', 'angry', 'point', 'ramen', 'sweat_drop', '훈계하면서도 침 삼킴', '야식 참자 유혹'],
  ['T204', 'chestnut', '단짠단짠 진리', '단 거 먹고 짠 거 먹기', 'happy', 'stand', 'coffee', 'sparkles', '번갈아 가며 끄덕끄덕', '단짠 간식 맛집'],
  ['T205', 'chestnut', '속 더부룩함', '야식 다음 날 아침 후회', 'dizzy', 'slump', 'none', 'gloom', '배 만지며 찡그린 얼굴', '과식 후회 소화제'],

  ['T206', 'pumpkin', '맛있게 먹어!', '식사 인사·응원', 'happy', 'pat', 'tea', 'hearts', '따뜻하게 미소 지으며 인사', '맛있게먹어 식사'],
  ['T207', 'pumpkin', '건강식 챙겨', '샐러드·호박죽 추천', 'shy', 'stand', 'tea', 'sparkles', '정성스레 그릇 내밈', '건강 웰빙 식단'],
  ['T208', 'pumpkin', '따뜻한 차 한잔', '비 오는 날·추운 날 감성', 'happy', 'hug', 'tea', 'hearts', '김 모락모락 컵 감싸 쥠', '티타임 차 여유'],
  ['T209', 'pumpkin', '오늘 내가 쏨!', '멋지게 한턱낼 때', 'biglaugh', 'flex', 'card', 'confetti', '카드 꺼내며 호탕한 웃음', '내가쏜다 한턱 플렉스'],
  ['T210', 'pumpkin', '과식 금지령', '배 터지기 전 브레이크', 'determined', 'crossed', 'none', 'exclamation', '손바닥 내밀며 스톱', '과식금지 그만먹어'],
]);

// ============================================================================
// 8. 밈·드립·주접·인터넷어 (meme: T211 ~ T240) — 추천 3종
// ============================================================================
const MEME_ITEMS = pack('meme', [
  ['T211', 'gamja', '어쩔티비 저쩔', '초딩·친구 티격태격 드립', 'tease', 'dance', 'none', 'lightning', '메롱 하듯 깐족대는 스텝', '어쩔티비 저쩔 깐족'],
  ['T212', 'gamja', '맑눈광 등장', '웃는데 눈이 전혀 안 웃김', 'blank', 'stand', 'none', 'sparkles', '미동 없이 정면 응시 + 눈 반짝', '맑눈광 광기 무서움', true],
  ['T213', 'gamja', '럭키감자잖아~', '무슨 일이든 긍정 회로 풀가동', 'sparkle', 'hurray', 'clover', 'sparkles', '클로버 흔들며 윙크', '럭키비키 긍정 럭키감자', true],
  ['T214', 'gamja', '중꺾마 가자!', '중요한 건 꺾이지 않는 감자', 'determined', 'flex', 'flag', 'fire', '결의에 찬 주먹 불끈', '중꺾마 의지 포기금지'],
  ['T215', 'gamja', '왜요 제가 감자?', '모르는 척 시치미 떼기', 'innocent', 'peek', 'none', 'question', '눈 동그랗게 뜨고 시치미', '시치미 모름쇠 감자'],

  ['T216', 'goguma', '느좋인데 이거?', '느낌 좋은 거 발견했을 때', 'cool', 'point', 'thumbs_up', 'sparkles', '손가락 핑거스냅 찰칵', '느좋 느낌좋다 감성'],
  ['T217', 'goguma', '완전 사기캐', '능력이 말도 안 될 때 감탄', 'shock', 'hurray', 'crown', 'lightning', '두 손 머리 위로 감탄', '사기캐 레전드 대박'],
  ['T218', 'goguma', '갑분싸 실화냐', '분위기 싸해졌을 때 수습', 'sweat', 'peek', 'none', 'sweat_drop', '식은땀 줄줄 흘리며 눈치', '갑분싸 눈치 민망'],
  ['T219', 'goguma', '너 T발 C야?', '공감 없이 팩트만 말할 때', 'angry', 'point', 'none', 'exclamation', '눈 째려보며 손가락질', 'TF MBTI 서운 팩폭'],
  ['T220', 'goguma', '혼절 직전ㅋㅋ', '너무 웃기거나 충격받았을 때', 'dead', 'sob_floor', 'none', 'lightning', '뒤로 발라당 넘어감', '혼절 기절 웃김'],

  ['T221', 'algamja', '내 뇌 정지옴', '갑작스런 질문에 버퍼링', 'dizzy', 'stand', 'none', 'question', '머리 위 로딩 빙글빙글', '뇌정지 버퍼링 멍'],
  ['T222', 'algamja', '머선129?!', '도대체 무슨 일이냐고 물을 때', 'shock', 'jump', 'none', 'exclamation', '펄쩍 뛰며 두 눈 휘둥그레', '머선129 무슨일 놀람'],
  ['T223', 'algamja', '알빠노...?', '상관없을 때 쪼꼬만 반항', 'blank', 'crossed', 'none', 'none', '무심하게 어깨 으쓱', '알빠노 노상관 쿨'],
  ['T224', 'algamja', '그잡채 인정', '완벽히 그 자체일 때', 'sparkle', 'clap', 'none', 'sparkles', '박수 치며 눈 반짝', '그잡채 인정 완벽'],
  ['T225', 'algamja', '뉴비 살려줘', '처음 해봐서 아무것도 모름', 'plead', 'pray', 'bandaid', 'sweat_drop', '쪼그라들어 눈물 글썽', '뉴비 초보 도와줘'],

  ['T226', 'corn', '스불재 터짐', '스스로 불러온 재앙 직면', 'cry', 'slump', 'fire', 'sweat_drop', '본인 머리 쥐어뜯는 중', '스불재 자업자득 망함'],
  ['T227', 'corn', '내적 댄스 중', '겉은 얌전 속은 클럽', 'cool', 'dance', 'none', 'music_notes', '살짝 발만 까딱거리며 리듬', '내적댄스 신남 음악'],
  ['T228', 'corn', '오히려 좋아!', '위기를 기회로 바꾸는 마인드', 'biglaugh', 'point', 'thumbs_up', 'sparkles', '쌍따봉 치켜세우며 활짝', '오히려좋아 긍정 럭키', true],
  ['T229', 'corn', '스밍/떡상 가자', '주식·조회수·인기 상승 기원', 'sparkle', 'hurray', 'flag', 'fire', '상승 화살표 그리며 만세', '떡상 가즈아 상승'],
  ['T230', 'corn', '스포 금지!!', '스포일러 발설자 즉각 차단', 'furious', 'crossed', 'megaphone', 'lightning', '귀 막고 확성기 경고', '스포금지 스포일러 차단'],

  ['T231', 'chestnut', '긁혔니?ㅋㅋ', '상대 반응에 약 올릴 때', 'tease', 'point', 'none', 'sparkles', '입꼬리 비죽 올리며 깐족', '긁혔니 약올림 밈'],
  ['T232', 'chestnut', '그건 니 생각', '선 긋는 냉정한 한마디', 'cool', 'crossed', 'none', 'none', '무표정으로 고개 절레절레', '그건니생각 팩폭 단호'],
  ['T233', 'chestnut', '갓벽 그 자체', '흠잡을 데 없이 완벽할 때', 'smug', 'point', 'thumbs_up', 'sparkles', '반짝 빛나는 엄지 척', '갓벽 완벽 최고'],
  ['T234', 'chestnut', '무지성 찬성', '이유 묻지 않고 무조건 콜', 'happy', 'hurray', 'none', 'exclamation', '묻지마 만세 끄덕끄덕', '무지성 찬성 콜'],
  ['T235', 'chestnut', 'TMI 주의보', '안 물어본 정보 쏟아질 때', 'blank', 'stand', 'umbrella', 'sweat_drop', '우산 펼쳐 TMI 방어', 'TMI 노정보'],

  ['T236', 'pumpkin', '감다살이네~', '감 다 살았다 칭찬할 때', 'sparkle', 'clap', 'none', 'sparkles', '박수 짝짝 치며 감탄', '감다살 센스 칭찬'],
  ['T237', 'pumpkin', '감다죽 ㅋㅋ', '감 다 죽었다고 놀릴 때', 'dead', 'slump', 'none', 'gloom', '고개 푹 숙이고 땀 삐질', '감다죽 노잼 놀림'],
  ['T238', 'pumpkin', '이왜진?!', '이게 왜 진짜냐며 경악', 'shock', 'peek', 'none', 'exclamation', '안경 벗듯 눈 비비고 확인', '이왜진 진짜냐 놀람'],
  ['T239', 'pumpkin', '오뱅알 완료', '오늘 뱅송/수업/공부 완료', 'happy', 'bow', 'laptop', 'sparkles', '노트북 덮고 뿌듯 인사', '완료 수고 갓생'],
  ['T240', 'pumpkin', '폼 떨어졌네', '살짝 삐끗한 친구 놀리기', 'tease', 'stand', 'fan', 'none', '부채 부치며 여유로운 미소', '놀림 폼떨어짐 밈'],
]);

// ============================================================================
// 9. 소비·텅장·월급·로또 (flex: T241 ~ T270) — 추천 3종
// ============================================================================
const FLEX_ITEMS = pack('flex', [
  ['T241', 'gamja', '월급 로그아웃', '월급 스치고 바로 텅장 될 때', 'cry', 'wave', 'money', 'tears_stream', '돈에 날개 달려 날아감', '월급 텅장 로그아웃 돈', true],
  ['T242', 'gamja', '내돈내산 인증', '만족스러운 소비 자랑', 'happy', 'flex', 'gift', 'sparkles', '쇼핑백/상자 들고 뿌듯', '내돈내산 쇼핑 언박싱'],
  ['T243', 'gamja', '통장 잔고 0원', '카드 긁기 전 눈물 나는 현실', 'dead', 'slump', 'empty_wallet', 'gloom', '빈 지갑 뒤집어 먼지 풀풀', '텅장 거지 잔고0원', true],
  ['T244', 'gamja', '소확행 지름', '작고 확실한 지름의 기쁨', 'sparkle', 'dance', 'card', 'hearts', '카드 흔들며 행복한 춤', '소확행 쇼핑 지름'],
  ['T245', 'gamja', '로또 1등 기원', '매주 토요일 저녁의 꿈', 'plead', 'pray', 'clover', 'sparkles', '로또 용지(?) 쥐고 간절 기도', '로또 1등 부자 기원'],

  ['T246', 'goguma', '결제 완료~!', '고민 끝 쿨하게 질렀을 때', 'cool', 'point', 'card', 'confetti', '카드 쓱 긋고 쿨한 미소', '결제완료 지름신 플렉스', true],
  ['T247', 'goguma', '지름신 강림', '장바구니 싹 다 결제 위기', 'heart_eyes', 'hurray', 'card', 'lightning', '눈에 하트 빛나며 클릭', '지름신 쇼핑 장바구니'],
  ['T248', 'goguma', '특가 득템함', '세일 기간 최저가 성공', 'biglaugh', 'jump', 'gift', 'sparkles', '전리품 들고 환호 점프', '특가 세일 득템'],
  ['T249', 'goguma', '할부의 노예', '미래의 나에게 맡긴 카드값', 'dizzy', 'slump', 'card', 'sweat_drop', '청구서 보고 어지럼증', '할부 카드값 빚'],
  ['T250', 'goguma', '부자 되세요~', '새해·친구 응원 덕담', 'sparkle', 'hurray', 'money', 'confetti', '돈 뿌리는 포즈로 축복', '부자 돈복 덕담'],

  ['T251', 'algamja', '과자 사줘잉', '작은 간식/선물 조르기', 'plead', 'hug', 'empty_wallet', 'hearts', '빈 손 내밀고 애절 눈빛', '사줘 용돈 간식'],
  ['T252', 'algamja', '꽁돈 생겼다!', '생각지도 못한 용돈·환급금', 'biglaugh', 'jump', 'money', 'sparkles', '동전/지폐 껴안고 방방 뜀', '꽁돈 용돈 환급 개이득'],
  ['T253', 'algamja', '아껴 쓰자...', '과소비 후 반성 타임', 'shy', 'bow', 'empty_wallet', 'sweat_drop', '지갑 꽉 닫고 눈물', '절약 반성 아끼기'],
  ['T254', 'algamja', '살까 말까?', '장바구니 앞에서 무한 고민', 'blank', 'peek', 'phone', 'question', '장바구니 버튼 앞에 손 떨림', '고민 장바구니 살까말까'],
  ['T255', 'algamja', '택배 왔다!!', '문 앞 택배 발견 시 최고 텐션', 'sparkle', 'run', 'gift', 'confetti', '택배 상자 향해 전력 질주', '택배 언박싱 설렘'],

  ['T256', 'corn', '플렉스 해버림', '기분 내서 크게 쐈을 때', 'cool', 'flex', 'money', 'confetti', '선글라스 끼고 돈다발 흔듦', '플렉스 flex 돈자랑'],
  ['T257', 'corn', '가성비 갑이네', '가격 대비 성능 최고 제품 발견', 'smug', 'point', 'thumbs_up', 'sparkles', '엄지 척 + 계산기 톡톡', '가성비 추천 꿀템'],
  ['T258', 'corn', '공짜 좋아!!', '이벤트 당첨·무료 나눔 환호', 'biglaugh', 'hurray', 'gift', 'exclamation', '양손 들고 공짜 만세', '공짜 무료 이벤트'],
  ['T259', 'corn', '물가 미쳤네', '밥값·커피값 보고 기절', 'shock', 'slump', 'empty_wallet', 'lightning', '영수증 보고 충격', '물가 비싸 충격'],
  ['T260', 'corn', '다음 달의 나', '카드값 미루며 자기합리화', 'tease', 'wave', 'card', 'music_notes', '미래의 나에게 떠넘기는 손짓', '할부 내일의나 소비'],

  ['T261', 'chestnut', '그거 사지 마', '친구 충동구매 말리는 수문장', 'determined', 'crossed', 'none', 'exclamation', '카드 뺏듯이 팔로 막아섬', '충동구매 금지 말림'],
  ['T262', 'chestnut', '무지출 챌린지', '오늘 하루 0원 쓰기 도전', 'determined', 'stand', 'empty_wallet', 'fire', '지갑에 자물쇠 채우는 모션', '무지출 절약 챌린지'],
  ['T263', 'chestnut', '돈이 최고야', '현실적인 자본주의 미소', 'smug', 'hug', 'money', 'sparkles', '돈 껴안고 씨익 웃음', '돈최고 자본주의'],
  ['T264', 'chestnut', '또 샀냐?', '택배 매일 오는 친구에게 일침', 'blank', 'point', 'gift', 'sweat_drop', '택배 상자 가리키며 정색', '과소비 택배 잔소리'],
  ['T265', 'chestnut', '입금 확인요', '정산·더치페이 독촉용', 'cool', 'stand', 'phone', 'exclamation', '계좌번호 내밀듯 폰 들이댐', '더치페이 정산 입금'],

  ['T266', 'pumpkin', '사면 0원이야', '사고 싶으면 사라는 뽐뿌 유혹', 'wink', 'point', 'card', 'sparkles', '악마의 속삭임처럼 유혹', '뽐뿌 지름 유혹'],
  ['T267', 'pumpkin', '적금 만기다!', '모아둔 돈 탈 때의 뿌듯함', 'sparkle', 'hurray', 'trophy', 'confetti', '황금 트로피 들고 만세', '적금 만기 저축 성공'],
  ['T268', 'pumpkin', '노후 준비 중', '작고 소중한 재테크 시작', 'happy', 'stand', 'clover', 'sparkles', '모종 심듯 동전 심는 모션', '저축 재테크 투자'],
  ['T269', 'pumpkin', '세일 종료 1분전', '지금 안 사면 손해 긴급 알람', 'shock', 'run', 'alarm', 'fire', '시계 보며 급하게 뛰어감', '세일 마감 급함'],
  ['T270', 'pumpkin', '돈쭐 내줄게', '착한 가게·친구 응원 소비', 'happy', 'pat', 'money', 'hearts', '기분 좋게 지폐 건네기', '돈쭐 응원 소비'],
]);

// ============================================================================
// 10. 기념일·계절·축하·파티 (season: T271 ~ T300) — 추천 3종
// ============================================================================
const SEASON_ITEMS = pack('season', [
  ['T271', 'gamja', '생일 축하해!', '생일자 축하 대표 스티커', 'biglaugh', 'hurray', 'cake', 'confetti', '생일 케이크 들고 팡파레', '생일 축하 케이크 파티', true],
  ['T272', 'gamja', '새해 복 듬뿍!', '신정·설날 인사 만능', 'happy', 'bow', 'money', 'sparkles', '세배하듯 공손하게 큰절', '새해 복 설날 인사', true],
  ['T273', 'gamja', '추석 잘 보내!', '한가위 풍성한 안부 인사', 'happy', 'wave', 'gift', 'sparkles', '선물 세트 들고 밝게 손 흔듦', '추석 한가위 명절'],
  ['T274', 'gamja', '감기 조심해', '환절기·겨울 따뜻한 안부', 'shy', 'stand', 'scarf', 'hearts', '목도리 꽁꽁 두르고 인사', '감기조심 환절기 겨울'],
  ['T275', 'gamja', '폭염 살려줘', '한여름 쪄 죽을 것 같을 때', 'melt', 'slump', 'fan', 'sweat_drop', '부채질하며 녹아내리는 중', '폭염 여름 더워 살려줘'],

  ['T276', 'goguma', '파티 타임!!', '축하할 일 생겨서 신난 밤', 'biglaugh', 'dance', 'party_hat', 'confetti', '고깔모자 쓰고 댄스', '파티 축하 신남'],
  ['T277', 'goguma', '내 계절 왔다!', '가을·겨울 군고구마 시즌 선언', 'sparkle', 'hurray', 'roasted', 'fire', '군고구마 시즌 당당 선포', '가을 겨울 군고구마 제철', true],
  ['T278', 'goguma', '메리 크리스마스', '연말 크리스마스 인사', 'happy', 'hug', 'gift', 'sparkles', '선물 상자 안고 반짝 눈빛', '크리스마스 연말 겨울'],
  ['T279', 'goguma', '봄바람 살랑~', '꽃피는 봄 나들이 기분', 'shy', 'dance', 'flower', 'hearts', '꽃 들고 사뿐사뿐 스텝', '봄 벚꽃 나들이'],
  ['T280', 'goguma', '수고한 올해!', '연말 한 해 마무리 격려', 'happy', 'bow', 'trophy', 'confetti', '트로피 들고 고마움 인사', '연말 한해 마무리'],

  ['T281', 'algamja', 'HBD 케이크!', '귀여운 막내의 생일 축하', 'sparkle', 'jump', 'cake', 'confetti', '케이크 촛불 후~ 부는 모션', '생일 HBD 축하'],
  ['T282', 'algamja', '눈 온다!!', '첫눈 올 때 순수한 설렘', 'biglaugh', 'hurray', 'scarf', 'sparkles', '하늘 올려다보며 팔 벌림', '첫눈 눈 겨울 설렘'],
  ['T283', 'algamja', '비 주룩주룩', '장마철 우산 쓰고 우울/감성', 'plead', 'stand', 'umbrella', 'sweat_drop', '우산 쓰고 발 동동', '비 장마 우산 날씨'],
  ['T284', 'algamja', '추워 꽁꽁', '칼바람 부는 날 패딩 무장', 'cry', 'slump', 'scarf', 'gloom', '이빨 딱딱 부딪히며 덜덜', '추워 겨울 한파'],
  ['T285', 'algamja', '소풍 가고파', '화창한 날씨에 놀러 가고 싶음', 'happy', 'run', 'flower', 'music_notes', '꽃 들고 신나게 달려감', '소풍 나들이 봄 가을'],

  ['T286', 'corn', '축하 폭죽 팡!', '합격·결혼·기념일 만능 축하', 'biglaugh', 'jump', 'party_hat', 'confetti', '폭죽 빵빵 터뜨리며 점프', '축하 팡파레 기념일'],
  ['T287', 'corn', '바캉스 가자!', '여름 휴가 바다 출발', 'cool', 'dance', 'fan', 'sparkles', '선글라스 끼고 신난 웨이브', '휴가 바캉스 여름 바다'],
  ['T288', 'corn', '할로윈 스푸키', '10월 유쾌한 할로윈 드립', 'tease', 'peek', 'party_hat', 'lightning', '장난기 가득한 포즈', '할로윈 파티 사탕'],
  ['T289', 'corn', '수능/시험 대박', '수험생 응원 특집', 'determined', 'hurray', 'clover', 'fire', '응원 깃발 휘두르며 외침', '수능 시험 대박 응원'],
  ['T290', 'corn', '건강이 최고!', '명절·새해 건강 기원', 'happy', 'flex', 'thumbs_up', 'sparkles', '알통 뽐내며 건강 인사', '건강 새해 명절 덕담'],

  ['T291', 'chestnut', '생일? 축하한다', '츤데레식 생일 축하', 'shy', 'stand', 'cake', 'blush_steam', '고개 돌리고 케이크 내밈', '생일 축하 츤데레'],
  ['T292', 'chestnut', '더위 조심혀', '폭염에 쓰러지지 말라는 안부', 'cool', 'wave', 'fan', 'none', '부채 흔들며 한 마디', '여름 더위 안부'],
  ['T293', 'chestnut', '가을 탄다...', '낙엽 떨어지는 가을 감성', 'blank', 'slump', 'scarf', 'gloom', '먼 산 바라보며 센치함', '가을 감성 센치'],
  ['T294', 'chestnut', '설날 세뱃돈?', '용돈 기대하는 눈빛', 'smug', 'stand', 'money', 'sparkles', '은근슬쩍 손 내미는 모션', '설날 세뱃돈 용돈'],
  ['T295', 'chestnut', '내년엔 갓생', '새해 첫날 다짐(작심삼일?)', 'determined', 'point', 'flag', 'fire', '새해 계획표 가리키며 결심', '새해 목표 다짐'],

  ['T296', 'pumpkin', '해피 할로윈!', '단호박 본인 등판의 날', 'biglaugh', 'hurray', 'gift', 'confetti', '할로윈 주인장 포스 뿜뿜', '할로윈 단호박 파티'],
  ['T297', 'pumpkin', '따뜻한 겨울', '포근하게 겨울 보내자는 인사', 'happy', 'hug', 'tea', 'hearts', '모닥불 옆처럼 포근한 표정', '겨울 따뜻 연말'],
  ['T298', 'pumpkin', '기념일 축하해', '커플·친구·회사 기념일 축하', 'sparkle', 'bow', 'flower', 'hearts', '꽃다발 안겨주는 인사', '기념일 축하 꽃'],
  ['T299', 'pumpkin', '졸업 축하해!', '새로운 출발을 응원하는 마음', 'happy', 'pat', 'flower', 'confetti', '졸업 꽃다발 건네며 토닥', '졸업 입학 축하 출발'],
  ['T300', 'pumpkin', '올해도 고마워', '구황작물단 300종 피날레 인사', 'sparkle', 'hurray', 'heart_big', 'confetti', '하트 들고 환하게 인사', '고마워 연말 피날레 감사'],
]);

export const TICON_LIST = [
  ...DAILY_ITEMS,
  ...WORK_ITEMS,
  ...LOVE_ITEMS,
  ...CHEER_ITEMS,
  ...ANGER_ITEMS,
  ...LAZY_ITEMS,
  ...FOOD_ITEMS,
  ...MEME_ITEMS,
  ...FLEX_ITEMS,
  ...SEASON_ITEMS,
];

const THEME_MAP = Object.fromEntries(TICON_THEMES.map((t) => [t.id, t]));
const CHAR_MAP = Object.fromEntries(TICON_CHARACTERS.map((c) => [c.id, c]));

export function getThemeMeta(themeId) {
  return THEME_MAP[themeId] || TICON_THEMES[0];
}

export function getCharMeta(charId) {
  return CHAR_MAP[charId] || TICON_CHARACTERS[0];
}

export const RECOMMENDED_PACK_32 = TICON_LIST.filter((item) => item.best).map((item) => item.id);

// 캐릭터별 50종을 10개씩 5시트로 묶은 총 30개 수채화 시트 생성 계획 (5x2 그리드 × 30장 = 300종)
export const SHEET_PLAN = TICON_CHARACTERS.flatMap((c) => {
  const charItems = TICON_LIST.filter((item) => item.char === c.id);
  const sheets = [];
  for (let i = 0; i < 5; i++) {
    sheets.push({
      sheetId: `${c.id}-${i + 1}`,
      char: c.id,
      charName: c.name,
      part: i + 1,
      items: charItems.slice(i * 10, (i + 1) * 10),
    });
  }
  return sheets;
});
