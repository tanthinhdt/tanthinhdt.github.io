import React, { useEffect, useMemo, useState } from 'react';
import { LanguageContext } from './languageContext';

const translations = {
  en: {
    countries: { Vietnam: 'Vietnam', 'South Korea': 'South Korea', 'United States': 'United States', Japan: 'Japan', 'Other countries': 'Other countries' },
    nav: { home: 'Home', experience: 'Experience', publications: 'Publications', awards: 'Awards', credentials: 'Credentials' },
    language: { label: 'Language', switchTo: 'Switch language' },
    controls: { primaryNavigation: 'Primary navigation', themeSystem: 'System theme', themeLight: 'Light theme', themeDark: 'Dark theme', cycleTheme: 'Change theme', toggleMenu: 'Toggle navigation menu', skipToContent: 'Skip to main content' },
    imageViewer: { open: 'Enlarge photo', zoomIn: 'Zoom in', zoomOut: 'Zoom out', reset: 'Reset zoom', close: 'Close' },
    home: {
      greeting: "Hi, I'm", englishName: 'English Name:', koreanName: 'Korean Name:', from: 'From:',
      profileTitle: 'Biomedical AI Researcher',
      currentStatus: 'Graduate researcher at Sungkyunkwan University',
      positioning: 'I apply artificial intelligence to peptide research and medical imaging.',
      profileBio: 'My work combines bioinformatics, deep learning, and computer vision to study therapeutic peptides and biomedical images.',
      viewSelectedWork: 'View selected work', contactMe: 'Contact me', profiles: 'Professional profiles',
      updatesKicker: 'Research journey', updates: 'Selected Updates', updatesIntro: 'Recent academic and research milestones.', visitLab: 'View lab profile', readUpdate: 'View details', researchLab: 'Research lab',
      selectedWorkKicker: 'Research in practice', selectedWork: 'Selected Research', selectedWorkIntro: 'Peer-reviewed work spanning audio-visual speech recognition and vision-based biomedical applications.', methods: 'Methods and topics',
      contactKicker: 'Let’s connect', contactTitle: 'Interested in research or collaboration?', contactDescription: 'I welcome conversations about peptide informatics, medical imaging, and biomedical AI.',
      researchInterests: 'Research Interests', personalEmail: 'Personal Email', affiliationEmail: 'Affiliation Email',
      education: 'Education', highlightedPublications: 'Highlighted Publications', viewAllPublications: 'View All Publications',
      featured: 'Featured', citation: 'citation', citations: 'citations', viewPaper: 'View Paper',
      experience: 'Experience', awards: 'Awards', details: 'Details', visitorMap: 'Visitors by Country',
      grade: 'Grade:', interest1: 'Anticancer Peptides', interest2: 'Peptide Prediction', interest3: 'Medical Imaging', interest4: 'Biomedical AI', visitors: 'Visitors around the world', visitorsLabel: 'World map showing visitor countries', countryList: 'Visitor countries ranked by visitors', conference: 'Conference', journal: 'Journal'
    },
    viewer: { title: '3D model', spin: 'Spin', labels: 'Labels', reset: 'Reset view', loading: 'Loading 3D model…', unavailable: '3D view is not available in this browser.', alt: 'Interactive 3D model of an idealized alpha-helix of {sequence}. Residues are coloured by class and labelled {first} to {last}.', caption: 'Idealized α-helix (φ −57°, ψ −47° for every residue), not an experimental structure or a prediction. A free {count}-residue peptide is usually disordered.', bonds: 'Dashed lines are backbone hydrogen bonds between residue i and i+4.', proline: 'Proline has no N–H to donate, so its bond is missing and it would bend a real helix.', drag: 'Drag to rotate.' },
    figure: { kicker: 'Sequence view', caption: 'My name, Tan Thinh, written in one-letter amino-acid code.', hydrophobic: 'Hydrophobic', polar: 'Polar uncharged', basic: 'Basic', acidic: 'Acidic', special: 'Special', captionCustom: '{name}, written in one-letter amino-acid code.', wheel: 'Helical wheel of {sequence}: {count} residues placed 100 degrees apart' },
    peptide: { label: 'Turn your name into a peptide', placeholder: 'Your name', build: 'Build peptide', copy: 'Copy link', copied: 'Link copied', copyFailed: 'Unable to copy the link.', reset: 'Back to Tan Thinh', privacy: 'Your name stays in your browser unless you share the link.', short: 'Enter at least two letters.', script: 'Please use Latin letters, for example “Jinseong”.', swapped: 'Letters outside the 20 standard amino acids use a close match: {swaps}.', truncated: 'Only the first {max} letters are used.', length: 'Residues', mass: 'Average mass', charge: 'Net charge, pH 7', hydropathy: 'Hydropathy (GRAVY)' },
    visitorMap: { intro: 'Visitors by country since the site launched.', updated: 'Last updated {date}. Larger bubbles mean more visitors.', unavailable: 'The map could not be loaded.' },
    experience: {
      tag: 'Career & Experience', title: 'Professional', titleAccent: 'Experience',
      description: 'My journey in AI engineering, data annotation, and quality assurance.',
      contributions: 'Key Contributions & Responsibilities:', credential: 'View Related Credential'
    },
    publications: {
      tag: 'Research & Scholarship', title: 'Publications &', titleAccent: 'Research',
      description: 'Peer-reviewed articles, international conference proceedings, and academic contributions in Artificial Intelligence, Computer Vision, and Speech Processing.',
      all: 'All Publications', conferences: 'Conferences', journals: 'Journals',
      search: 'Search by title, author, topic...', empty: 'No publications match your search criteria.',
      citation: 'citation', citations: 'citations', journal: 'journal', quartile: 'Journal', conference: 'conference', checked: 'checked',
      read: 'Read Paper', certificate: 'View Conference Certificate', poster: 'View Poster', sourceCode: 'Source Code', dataset: 'Dataset', copy: 'Copy BibTeX',
      copied: 'BibTeX Copied!', copyFailed: 'Unable to copy BibTeX.', hide: 'Hide BibTeX', show: 'Show BibTeX', countOne: ' publication', countMany: ' publications'
    },
    awards: {
      tag: 'Honors & Competitions', title: 'Awards &', titleAccent: 'Honors',
      description: 'Recognition of academic excellence, competitive coding challenges, and hackathons.',
      source: 'View FPT University Post', countOne: ' award', countMany: ' awards'
    },
    credentials: {
      tag: 'Credentials', title: 'Professional', titleAccent: 'Credentials',
      description: 'Certificates and credentials that document my professional training and experience.',
      certificate: 'View Certificate', download: 'Download PDF', experience: 'View Related Experience', courses: 'Courses', verify: 'Verify on Coursera', verifyCourse: 'Verify', countOne: ' credential', countMany: ' credentials'
    },
    footer: { rights: 'All rights reserved.' },
    labels: { Freelance: 'Freelance', Contract: 'Contract', Apprenticeship: 'Apprenticeship', Remote: 'Remote' },
    notFound: { title: 'Page not found', description: 'The page you requested does not exist or may have moved.', action: 'Return home' },
    seo: {
      home: { title: 'Duong Tan Thinh — Biomedical AI Researcher', description: 'Research portfolio of Duong Tan Thinh, focusing on artificial intelligence for peptides and medical imaging.' },
      experience: { title: 'Experience — Duong Tan Thinh', description: 'Professional experience in AI engineering, data quality, and Vietnamese-language AI systems.' },
      publications: { title: 'Publications — Duong Tan Thinh', description: 'Peer-reviewed research in audio-visual speech recognition, computer vision, and biomedical AI.' },
      awards: { title: 'Awards — Duong Tan Thinh', description: 'Academic honors and awards received by Duong Tan Thinh.' },
      credentials: { title: 'Credentials — Duong Tan Thinh', description: 'Professional certificates and academic credentials of Duong Tan Thinh.' },
      notFound: { title: 'Page not found — Duong Tan Thinh', description: 'The requested page could not be found.' }
    }
  },
  vi: {
    countries: { Vietnam: 'Việt Nam', 'South Korea': 'Hàn Quốc', 'United States': 'Hoa Kỳ', Japan: 'Nhật Bản', 'Other countries': 'Các quốc gia khác' },
    nav: { home: 'Trang chủ', experience: 'Kinh nghiệm', publications: 'Công bố', awards: 'Giải thưởng', credentials: 'Chứng chỉ' },
    language: { label: 'Ngôn ngữ', switchTo: 'Chuyển ngôn ngữ' },
    controls: { primaryNavigation: 'Điều hướng chính', themeSystem: 'Giao diện hệ thống', themeLight: 'Giao diện sáng', themeDark: 'Giao diện tối', cycleTheme: 'Đổi giao diện', toggleMenu: 'Bật hoặc tắt menu điều hướng', skipToContent: 'Chuyển đến nội dung chính' },
    imageViewer: { open: 'Phóng to ảnh', zoomIn: 'Phóng to', zoomOut: 'Thu nhỏ', reset: 'Đặt lại thu phóng', close: 'Đóng' },
    home: {
      greeting: 'Xin chào, tôi là', englishName: 'Tên tiếng Anh:', koreanName: 'Tên tiếng Hàn:', from: 'Đến từ:',
      profileTitle: 'Nhà nghiên cứu AI y sinh',
      currentStatus: 'Nghiên cứu sinh tại Đại học Sungkyunkwan',
      positioning: 'Tôi ứng dụng trí tuệ nhân tạo vào nghiên cứu peptide và ảnh y sinh.',
      profileBio: 'Công việc của tôi kết hợp tin sinh học, học sâu và thị giác máy tính để nghiên cứu peptide trị liệu và ảnh y sinh.',
      viewSelectedWork: 'Xem nghiên cứu nổi bật', contactMe: 'Liên hệ', profiles: 'Hồ sơ chuyên môn',
      updatesKicker: 'Hành trình nghiên cứu', updates: 'Cập nhật nổi bật', updatesIntro: 'Các cột mốc học thuật và nghiên cứu gần đây.', visitLab: 'Xem hồ sơ phòng lab', readUpdate: 'Xem chi tiết', researchLab: 'Phòng nghiên cứu',
      selectedWorkKicker: 'Nghiên cứu trong thực tiễn', selectedWork: 'Nghiên cứu nổi bật', selectedWorkIntro: 'Các công trình phản biện về nhận dạng tiếng nói nghe–nhìn và ứng dụng y sinh dựa trên thị giác máy tính.', methods: 'Phương pháp và chủ đề',
      contactKicker: 'Kết nối', contactTitle: 'Bạn quan tâm đến nghiên cứu hoặc hợp tác?', contactDescription: 'Tôi sẵn sàng trao đổi về tin học peptide, ảnh y sinh và AI y sinh.',
      researchInterests: 'Lĩnh vực nghiên cứu', personalEmail: 'Email cá nhân', affiliationEmail: 'Email trường',
      education: 'Học vấn', highlightedPublications: 'Công bố nổi bật', viewAllPublications: 'Xem tất cả công bố',
      featured: 'Nổi bật', citation: 'trích dẫn', citations: 'trích dẫn', viewPaper: 'Xem bài viết',
      experience: 'Kinh nghiệm', awards: 'Giải thưởng', details: 'Chi tiết', visitorMap: 'Khách truy cập theo quốc gia',
      grade: 'Xếp loại:', interest1: 'Peptide kháng ung thư', interest2: 'Dự đoán peptide', interest3: 'Ảnh y sinh', interest4: 'AI y sinh', visitors: 'Khách truy cập trên toàn thế giới', visitorsLabel: 'Bản đồ thế giới thể hiện các quốc gia của khách truy cập', countryList: 'Các quốc gia được xếp hạng theo số khách', conference: 'Hội nghị', journal: 'Tạp chí'
    },
    viewer: { title: 'Mô hình 3D', spin: 'Xoay', labels: 'Nhãn', reset: 'Đặt lại góc nhìn', loading: 'Đang tải mô hình 3D…', unavailable: 'Trình duyệt này không hỗ trợ khung nhìn 3D.', alt: 'Mô hình 3D tương tác của chuỗi xoắn α lý tưởng {sequence}. Các gốc được tô màu theo nhóm và gắn nhãn từ {first} đến {last}.', caption: 'Xoắn α lý tưởng (φ −57°, ψ −47° cho mọi gốc), không phải cấu trúc thực nghiệm hay dự đoán. Peptide {count} gốc tự do thường không có cấu trúc cố định.', bonds: 'Các đường đứt nét là liên kết hydro của khung chính giữa gốc i và i+4.', proline: 'Proline không có N–H để tạo liên kết nên thiếu một đường đứt nét và sẽ làm cong chuỗi xoắn thật.', drag: 'Kéo chuột để xoay.' },
    figure: { kicker: 'Trình tự', caption: 'Tên tôi, Tan Thinh, viết bằng mã amino acid một chữ cái.', hydrophobic: 'Kỵ nước', polar: 'Phân cực không tích điện', basic: 'Tính bazơ', acidic: 'Tính axit', special: 'Đặc biệt', captionCustom: '{name}, viết bằng mã amino acid một chữ cái.', wheel: 'Biểu đồ bánh xe xoắn của {sequence}: {count} gốc cách nhau 100 độ' },
    peptide: { label: 'Biến tên bạn thành một peptide', placeholder: 'Tên của bạn', build: 'Tạo peptide', copy: 'Sao chép liên kết', copied: 'Đã sao chép', copyFailed: 'Không thể sao chép liên kết.', reset: 'Về Tan Thinh', privacy: 'Tên bạn chỉ nằm trong trình duyệt, trừ khi bạn chia sẻ liên kết.', short: 'Hãy nhập ít nhất hai chữ cái.', script: 'Vui lòng dùng chữ cái Latinh, ví dụ “Jinseong”.', swapped: 'Các chữ cái không thuộc 20 amino acid chuẩn được thay bằng gốc gần nhất: {swaps}.', truncated: 'Chỉ dùng {max} chữ cái đầu tiên.', length: 'Số gốc', mass: 'Khối lượng trung bình', charge: 'Điện tích ở pH 7', hydropathy: 'Độ kỵ nước (GRAVY)' },
    visitorMap: { intro: 'Số khách truy cập theo quốc gia kể từ khi trang web ra mắt.', updated: 'Cập nhật lần cuối {date}. Hình tròn càng lớn, số khách càng nhiều.', unavailable: 'Không thể tải bản đồ.' },
    experience: {
      tag: 'Sự nghiệp & Kinh nghiệm', title: 'Kinh nghiệm', titleAccent: 'chuyên môn',
      description: 'Hành trình của tôi trong kỹ thuật AI, gán nhãn dữ liệu và đảm bảo chất lượng.',
      contributions: 'Đóng góp & trách nhiệm chính:', credential: 'Xem chứng chỉ liên quan'
    },
    publications: {
      tag: 'Nghiên cứu & Học thuật', title: 'Công bố &', titleAccent: 'Nghiên cứu',
      description: 'Các bài báo phản biện, kỷ yếu hội nghị quốc tế và đóng góp học thuật trong Trí tuệ nhân tạo, Thị giác máy tính và Xử lý tiếng nói.',
      all: 'Tất cả công bố', conferences: 'Hội nghị', journals: 'Tạp chí',
      search: 'Tìm theo tiêu đề, tác giả, chủ đề...', empty: 'Không có công bố phù hợp với tìm kiếm.',
      citation: 'trích dẫn', citations: 'trích dẫn', journal: 'tạp chí', quartile: 'Tạp chí', conference: 'hội nghị', checked: 'kiểm tra',
      read: 'Đọc bài viết', certificate: 'Xem chứng nhận hội nghị', poster: 'Xem poster', sourceCode: 'Mã nguồn', dataset: 'Bộ dữ liệu', copy: 'Sao chép BibTeX',
      copied: 'Đã sao chép BibTeX!', copyFailed: 'Không thể sao chép BibTeX.', hide: 'Ẩn BibTeX', show: 'Hiện BibTeX', countOne: ' công bố', countMany: ' công bố'
    },
    awards: {
      tag: 'Danh dự & Cuộc thi', title: 'Giải thưởng &', titleAccent: 'Danh dự',
      description: 'Ghi nhận thành tích học tập, các cuộc thi lập trình và hackathon.',
      source: 'Xem bài đăng của Đại học FPT', countOne: ' giải thưởng', countMany: ' giải thưởng'
    },
    credentials: {
      tag: 'Chứng chỉ', title: 'Chứng chỉ', titleAccent: 'chuyên môn',
      description: 'Các chứng chỉ ghi nhận quá trình đào tạo và kinh nghiệm chuyên môn của tôi.',
      certificate: 'Xem chứng chỉ', download: 'Tải PDF', experience: 'Xem kinh nghiệm liên quan', courses: 'Khóa học', verify: 'Xác minh trên Coursera', verifyCourse: 'Xác minh', countOne: ' chứng chỉ', countMany: ' chứng chỉ'
    },
    footer: { rights: 'Bảo lưu mọi quyền.' },
    labels: { Freelance: 'Tự do', Contract: 'Hợp đồng', Apprenticeship: 'Học việc', Remote: 'Từ xa' },
    notFound: { title: 'Không tìm thấy trang', description: 'Trang bạn yêu cầu không tồn tại hoặc đã được di chuyển.', action: 'Về trang chủ' },
    seo: {
      home: { title: 'Duong Tan Thinh — Nhà nghiên cứu AI y sinh', description: 'Hồ sơ nghiên cứu của Duong Tan Thinh, tập trung vào trí tuệ nhân tạo cho peptide và ảnh y sinh.' },
      experience: { title: 'Kinh nghiệm — Duong Tan Thinh', description: 'Kinh nghiệm trong kỹ thuật AI, chất lượng dữ liệu và các hệ thống AI tiếng Việt.' },
      publications: { title: 'Công bố — Duong Tan Thinh', description: 'Nghiên cứu phản biện về nhận dạng tiếng nói nghe–nhìn, thị giác máy tính và AI y sinh.' },
      awards: { title: 'Giải thưởng — Duong Tan Thinh', description: 'Danh hiệu học thuật và giải thưởng của Duong Tan Thinh.' },
      credentials: { title: 'Chứng chỉ — Duong Tan Thinh', description: 'Chứng chỉ chuyên môn và học thuật của Duong Tan Thinh.' },
      notFound: { title: 'Không tìm thấy trang — Duong Tan Thinh', description: 'Không thể tìm thấy trang được yêu cầu.' }
    }
  },
  ko: {
    countries: { Vietnam: '베트남', 'South Korea': '대한민국', 'United States': '미국', Japan: '일본', 'Other countries': '기타 국가' },
    nav: { home: '홈', experience: '경력', publications: '논문', awards: '수상', credentials: '자격증' },
    language: { label: '언어', switchTo: '언어 변경' },
    controls: { primaryNavigation: '주요 탐색', themeSystem: '시스템 테마', themeLight: '라이트 테마', themeDark: '다크 테마', cycleTheme: '테마 변경', toggleMenu: '탐색 메뉴 열기 또는 닫기', skipToContent: '본문으로 건너뛰기' },
    imageViewer: { open: '사진 확대', zoomIn: '확대', zoomOut: '축소', reset: '확대/축소 초기화', close: '닫기' },
    home: {
      greeting: '안녕하세요, 저는', englishName: '영어 이름:', koreanName: '한국 이름:', from: '출신:',
      profileTitle: '바이오메디컬 AI 연구자',
      currentStatus: '성균관대학교 대학원 연구자',
      positioning: '펩타이드 연구와 의료 영상에 인공지능을 적용합니다.',
      profileBio: '바이오인포매틱스, 딥러닝, 컴퓨터 비전을 결합하여 치료용 펩타이드와 의료 영상을 연구합니다.',
      viewSelectedWork: '주요 연구 보기', contactMe: '연락하기', profiles: '전문 프로필',
      updatesKicker: '연구 여정', updates: '주요 소식', updatesIntro: '최근 학업 및 연구 이정표입니다.', visitLab: '연구실 프로필 보기', readUpdate: '자세히 보기', researchLab: '소속 연구실',
      selectedWorkKicker: '실제 연구', selectedWork: '주요 연구', selectedWorkIntro: '오디오·비주얼 음성 인식과 비전 기반 바이오메디컬 응용에 관한 동료 심사 연구입니다.', methods: '방법 및 주제',
      contactKicker: '연락하기', contactTitle: '연구 또는 협업에 관심이 있으신가요?', contactDescription: '펩타이드 정보학, 의료 영상, 바이오메디컬 AI에 관한 대화를 환영합니다.',
      researchInterests: '연구 분야', personalEmail: '개인 이메일', affiliationEmail: '학교 이메일',
      education: '학력', highlightedPublications: '주요 논문', viewAllPublications: '모든 논문 보기',
      featured: '추천', citation: '회 인용', citations: '회 인용', viewPaper: '논문 보기',
      experience: '경력', awards: '수상', details: '자세히', visitorMap: '국가별 방문자',
      grade: '성적:', interest1: '항암 펩타이드', interest2: '펩타이드 예측', interest3: '의료 영상', interest4: '바이오메디컬 AI', visitors: '전 세계 방문자', visitorsLabel: '방문 국가를 보여주는 세계 지도', countryList: '방문자 수 기준 국가 순위', conference: '학술대회', journal: '저널'
    },
    viewer: { title: '3D 모델', spin: '회전', labels: '라벨', reset: '시점 초기화', loading: '3D 모델을 불러오는 중…', unavailable: '이 브라우저에서는 3D 보기를 사용할 수 없습니다.', alt: '이상적인 α-나선으로 만든 {sequence}의 대화형 3D 모델입니다. 잔기는 종류별로 색을 입히고 {first}부터 {last}까지 표시했습니다.', caption: '이상적인 α-나선 모델(모든 잔기에서 φ −57°, ψ −47°)이며 실험으로 얻은 구조나 예측이 아닙니다. 자유 상태의 {count}잔기 펩타이드는 보통 일정한 구조를 갖지 않습니다.', bonds: '점선은 잔기 i와 i+4 사이의 주쇄 수소 결합입니다.', proline: '프롤린은 내어줄 N–H가 없어 해당 결합이 빠지며, 실제 나선이라면 그 자리에서 꺾입니다.', drag: '드래그하여 회전하세요.' },
    figure: { kicker: '서열 보기', caption: '제 이름 Tan Thinh를 아미노산 한 글자 코드로 표기했습니다.', hydrophobic: '소수성', polar: '극성 비전하', basic: '염기성', acidic: '산성', special: '특수', captionCustom: '{name}: 아미노산 한 글자 코드로 표기했습니다.', wheel: '100도 간격으로 배치한 {count}개 잔기 {sequence}의 나선 바퀴 그림' },
    peptide: { label: '내 이름을 펩타이드로 만들기', placeholder: '이름', build: '펩타이드 만들기', copy: '링크 복사', copied: '링크 복사됨', copyFailed: '링크를 복사할 수 없습니다.', reset: 'Tan Thinh로 돌아가기', privacy: '링크를 공유하지 않는 한 이름은 브라우저 밖으로 전송되지 않습니다.', short: '두 글자 이상 입력하세요.', script: '로마자로 입력하세요. 예: “Jinseong”', swapped: '표준 아미노산 20종에 없는 글자는 가까운 잔기로 바꿨습니다: {swaps}.', truncated: '처음 {max}글자만 사용합니다.', length: '잔기 수', mass: '평균 분자량', charge: '순전하 (pH 7)', hydropathy: '소수성 지수 (GRAVY)' },
    visitorMap: { intro: '사이트 공개 이후 국가별 방문자 수입니다.', updated: '{date} 업데이트. 원이 클수록 방문자가 많습니다.', unavailable: '지도를 불러올 수 없습니다.' },
    experience: {
      tag: '경력 및 경험', title: '전문', titleAccent: '경력',
      description: 'AI 엔지니어링, 데이터 주석 및 품질 보증 분야에서의 여정입니다.',
      contributions: '주요 기여 및 업무:', credential: '관련 자격증 보기'
    },
    publications: {
      tag: '연구 및 학술 활동', title: '논문 및', titleAccent: '연구',
      description: '인공지능, 컴퓨터 비전 및 음성 처리 분야의 심사를 거친 논문과 국제 학술대회 발표 자료입니다.',
      all: '전체 논문', conferences: '학술대회', journals: '저널',
      search: '제목, 저자, 주제로 검색...', empty: '검색 조건에 맞는 논문이 없습니다.',
      citation: '회 인용', citations: '회 인용', journal: '저널', quartile: '저널', conference: '학술대회', checked: '확인',
      read: '논문 읽기', certificate: '학술대회 인증서 보기', poster: '포스터 보기', sourceCode: '소스 코드', dataset: '데이터셋', copy: 'BibTeX 복사',
      copied: 'BibTeX가 복사되었습니다!', copyFailed: 'BibTeX를 복사할 수 없습니다.', hide: 'BibTeX 숨기기', show: 'BibTeX 보기', countOne: '편', countMany: '편'
    },
    awards: {
      tag: '수상 및 대회', title: '수상 및', titleAccent: '영예',
      description: '학업 성취, 프로그래밍 대회 및 해커톤 수상 기록입니다.',
      source: 'FPT 대학교 게시물 보기', countOne: '건', countMany: '건'
    },
    credentials: {
      tag: '자격증', title: '전문', titleAccent: '자격증',
      description: '전문 교육 및 경험을 증명하는 자격증과 인증서입니다.',
      certificate: '인증서 보기', download: 'PDF 다운로드', experience: '관련 경력 보기', courses: '강좌', verify: 'Coursera에서 확인', verifyCourse: '확인', countOne: '건', countMany: '건'
    },
    footer: { rights: '모든 권리 보유.' },
    labels: { Freelance: '프리랜서', Contract: '계약직', Apprenticeship: '견습', Remote: '원격' },
    notFound: { title: '페이지를 찾을 수 없습니다', description: '요청한 페이지가 없거나 이동되었습니다.', action: '홈으로 돌아가기' },
    seo: {
      home: { title: 'Duong Tan Thinh — 바이오메디컬 AI 연구자', description: '펩타이드와 의료 영상을 위한 인공지능 연구에 집중하는 Duong Tan Thinh의 포트폴리오입니다.' },
      experience: { title: '경력 — Duong Tan Thinh', description: 'AI 엔지니어링, 데이터 품질, 베트남어 AI 시스템 관련 경력입니다.' },
      publications: { title: '논문 — Duong Tan Thinh', description: '오디오·비주얼 음성 인식, 컴퓨터 비전, 바이오메디컬 AI 분야의 동료 심사 연구입니다.' },
      awards: { title: '수상 — Duong Tan Thinh', description: 'Duong Tan Thinh의 학업 성취 및 수상 기록입니다.' },
      credentials: { title: '자격증 — Duong Tan Thinh', description: 'Duong Tan Thinh의 전문 및 학술 자격증입니다.' },
      notFound: { title: '페이지를 찾을 수 없습니다 — Duong Tan Thinh', description: '요청한 페이지를 찾을 수 없습니다.' }
    }
  }
};

const contentTranslations = {
  vi: {
    'exp-outlier-data-annotator': {
      role: 'Chuyên viên gán nhãn dữ liệu', description: 'Phát triển các câu hỏi toán học bằng tiếng Việt để huấn luyện khả năng suy luận logic của LLM.',
      highlights: ['Tạo câu hỏi toán học tiếng Việt cho việc huấn luyện suy luận logic', 'Cải thiện chất lượng và tính nhất quán của câu hỏi cho quá trình phát triển LLM']
    },
    'exp-highbrow-qa-lead': {
      role: 'Trưởng nhóm QA', description: 'Giám sát nhóm chuyên viên gán nhãn và triển khai quy trình QA để duy trì tính nhất quán của dữ liệu.',
      highlights: ['Dẫn dắt và hỗ trợ nhóm chuyên viên gán nhãn dữ liệu', 'Triển khai quy trình đảm bảo chất lượng cho bộ dữ liệu nhất quán, chất lượng cao', 'Theo dõi chất lượng gán nhãn và đưa ra phản hồi thiết thực']
    },
    'exp-highbrow-data-annotator': {
      role: 'Chuyên viên gán nhãn dữ liệu', description: 'Phát triển và tinh chỉnh các Vietnamese-language datasets để cải thiện độ chính xác và độ tự nhiên của phản hồi LLM.',
      highlights: ['Gán nhãn và tinh chỉnh các bộ dữ liệu tiếng Việt', 'Thiết kế và đánh giá câu hỏi để cải thiện chất lượng phản hồi LLM', 'Áp dụng hướng dẫn gán nhãn nhất quán trong quy trình chất lượng dữ liệu']
    },
    'exp-gradients-ai-engineer': {
      role: 'Kỹ sư AI', description: 'Đóng góp vào quy trình tinh chỉnh Vietnamese-language data và text retrieval cho các ứng dụng AI.',
      highlights: ['Tinh chỉnh phần tiếng Việt của bộ dữ liệu mC4', 'Hỗ trợ triển khai hệ thống truy hồi văn bản tiếng Việt']
    },
    'credential-isico-2023': { title: 'Chứng nhận hội nghị ISICO 2023', description: 'Chứng nhận hội nghị liên quan đến bài báo “Nhận dạng cây thuốc dựa trên Vision Transformer và BEiT.”' },
    'credential-ielts-2024': { title: 'International English Language Testing System (IELTS)', description: 'Điểm tổng: 7.5.' },
    'credential-fptu-ai-engineer': { title: 'Chứng nhận học việc Kỹ sư AI', issuer: 'Đại học FPT', description: 'Chứng nhận do Đại học FPT cấp sau khi hoàn thành chương trình học việc Kỹ sư AI tại Gradients Technologies Joint Stock Company.' },
    'credential-hugging-face-agents': { description: 'Chứng nhận Certificate of Excellence sau khi hoàn thành khóa học Hugging Face Agents Course.' },
    'credential-pytorch-basics': { description: 'Chứng nhận hoàn thành một dự án trực tuyến trên Coursera.' },
    'credential-certnexus-ceet': { description: 'Chứng chỉ chuyên môn (Professional Certificate) trên Coursera về đạo đức công nghệ ứng dụng, gồm 6 khóa học. Chứng chỉ này khác với chứng chỉ ngành CET-110.' },
    'credential-ai-foundations': { description: 'Chương trình Specialization trên Coursera gồm 3 khóa học về khái niệm và ứng dụng AI, cùng cách xây dựng chatbot với IBM Watson.' },
    'credential-python-for-everybody': { issuer: 'Đại học Michigan', description: 'Chương trình Specialization trên Coursera gồm 5 khóa học về lập trình Python: cấu trúc dữ liệu, dữ liệu web, cơ sở dữ liệu và trực quan hóa dữ liệu.' },
    'credential-computer-communications': { issuer: 'Hệ thống Đại học Colorado', description: 'Chương trình Specialization trên Coursera gồm 4 khóa học về kiến trúc mạng, thiết kế giao thức và TCP/IP.' },
    'credential-web-design-for-everybody': { issuer: 'Đại học Michigan', description: 'Chương trình Specialization trên Coursera gồm 5 khóa học về HTML5, CSS3, JavaScript và thiết kế web đáp ứng, dễ tiếp cận.' },
    'credential-neural-networks': { description: 'Chứng nhận hoàn thành một khóa học trực tuyến trên Coursera.' },
    'credential-academic-skills': { issuer: 'Đại học Sydney', description: 'Chương trình Specialization trên Coursera gồm 5 khóa học về năng lực số, giải quyết vấn đề, tư duy phản biện và giao tiếp trong môi trường đại học.' },
    'credential-tensorflow': { description: 'Chứng nhận hoàn thành một khóa học trực tuyến trên Coursera.' },
    'credential-machine-learning-python': { description: 'Chứng nhận hoàn thành một khóa học trực tuyến trên Coursera.' },
    'credential-mathematics-ml': { description: 'Hoàn thành 2 khóa học trên Coursera về đại số tuyến tính và giải tích nhiều biến.' },
    'edu-2': { degree: 'Thạc sĩ và Tiến sĩ liên thông', institution: 'Đại học Sungkyunkwan', details: 'Chuyên ngành: Công nghệ sinh học tích hợp.', grade: 'Đang theo học' },
    'edu-1': { degree: 'Bằng cử nhân', institution: 'Đại học FPT', details: 'Chuyên ngành: Trí tuệ nhân tạo.', grade: 'Xuất sắc' },
    'update-cbbl-2025': { title: 'Gia nhập CBBL tại Đại học Sungkyunkwan', description: 'Bắt đầu chương trình Thạc sĩ–Tiến sĩ liên thông, tập trung vào nghiên cứu peptide và ảnh y sinh bằng tin sinh học và AI.' },
    'update-mapr-2025': { title: 'Công bố nghiên cứu nhận dạng tiếng nói nghe–nhìn tiếng Việt', description: 'Trình bày nghiên cứu phản biện tại MAPR về kết hợp tín hiệu âm thanh và chuyển động môi cho nhận dạng tiếng nói tiếng Việt.' },
    'update-valedictorian-2024': { title: 'Được vinh danh là thủ khoa Đại học FPT', description: 'Được công nhận là Thủ khoa Khóa 3 ngành Kỹ thuật và Công nghệ nhờ thành tích học tập và năng lực lãnh đạo.' },
    'award-fptu-valedictorian-engineering-technology-2024': { organization: 'Đại học FPT', title: 'Thủ khoa Khóa 3 ngành Kỹ thuật và Công nghệ', description: 'Được vinh danh là Thủ khoa Khóa 3 ngành Kỹ thuật và Công nghệ nhờ thành tích học tập và năng lực lãnh đạo xuất sắc.' },
    'award-fptu-honorable-student-summer-2024': { organization: 'Đại học FPT', title: 'Sinh viên Giỏi học kỳ Summer 2024', description: 'Được Đại học FPT trao giấy khen Sinh viên Giỏi của học kỳ Summer 2024.' },
    'award-fptu-honorable-student-spring-2024': { organization: 'Đại học FPT', title: 'Sinh viên Giỏi học kỳ Spring 2024', description: 'Được Đại học FPT trao giấy khen Sinh viên Giỏi của học kỳ Spring 2024.' },
    'award-fptu-excellent-student-fall-2023': { organization: 'Đại học FPT', title: 'Sinh viên Xuất sắc học kỳ Fall 2023', description: 'Được Đại học FPT trao giấy khen Sinh viên Xuất sắc của học kỳ Fall 2023.' },
    'award-fptu-excellent-student-spring-2023': { organization: 'Đại học FPT', title: 'Sinh viên Xuất sắc học kỳ Spring 2023', description: 'Được Đại học FPT trao giấy khen Sinh viên Xuất sắc của học kỳ Spring 2023.' },
    'award-fptu-top-5-major-group-spring-2023': { organization: 'Đại học FPT', title: 'Top 5 khối ngành học kỳ Spring 2023', description: 'Được Đại học FPT vinh danh đạt thành tích Top 5 khối ngành học kỳ Spring 2023.' },
    'award-fptu-excellent-student-summer-2022': { organization: 'Đại học FPT', title: 'Sinh viên Xuất sắc học kỳ Summer 2022', description: 'Được Đại học FPT trao giấy khen Sinh viên Xuất sắc của học kỳ Summer 2022.' },
    'award-fptu-top-5-major-group-summer-2022': { organization: 'Đại học FPT', title: 'Top 5 khối ngành học kỳ Summer 2022', description: 'Được vinh danh tại Student Achievement Awards của Đại học FPT với danh hiệu Top 5 khối ngành học kỳ Summer 2022.' },
    'award-fptu-honorable-student-spring-2022': { organization: 'Đại học FPT', title: 'Sinh viên Giỏi học kỳ Spring 2022', description: 'Được Đại học FPT trao giấy khen Sinh viên Giỏi của học kỳ Spring 2022.' },
    'award-fptu-honorable-student-summer-2021': { organization: 'Đại học FPT', title: 'Sinh viên Giỏi học kỳ Summer 2021', description: 'Được Đại học FPT trao giấy khen Sinh viên Giỏi của học kỳ Summer 2021.' },
    'award-fptu-full-scholarship-2020': { organization: 'Đại học FPT', title: 'Học bổng toàn phần', description: 'Được Đại học FPT trao học bổng toàn phần trị giá 289.800.000 VNĐ khi là học sinh Trường THPT Chuyên Tiền Giang.' },
    'award-30-4-olympic-physics-silver-2019': { organization: 'Sở Giáo dục và Đào tạo Thành phố Hồ Chí Minh', title: 'Huy chương Bạc môn Vật lý, Kỳ thi Olympic truyền thống 30/4 năm 2019', description: 'Đạt Huy chương Bạc môn Vật lý khối 11 tại Kỳ thi Olympic truyền thống 30/4 lần thứ XXV tổ chức ở Thành phố Hồ Chí Minh, khi là học sinh Trường THPT Chuyên Tiền Giang.' },
    'award-southern-summer-camp-physics-bronze-2018': { organization: 'Sở Giáo dục và Đào tạo tỉnh Kiên Giang', title: 'Huy chương Đồng môn Vật lý, Trại hè Phương Nam lần thứ V', description: 'Đạt Huy chương Đồng môn Vật lý tại Trại hè Phương Nam lần thứ V tổ chức ở Kiên Giang, khi là học sinh Trường THPT Chuyên Tiền Giang.' },
    'award-30-4-olympic-physics-bronze-2018': { organization: 'Trường THPT Chuyên Lê Hồng Phong, Thành phố Hồ Chí Minh', title: 'Huy chương Đồng môn Vật lý, Kỳ thi Olympic 30/4 năm 2018', description: 'Đạt Huy chương Đồng môn Vật lý tại Kỳ thi Olympic 30/4 lần thứ XXIV.' },
    'mapr-2025': { title: 'Vietnamese Automatic Speech Recognition Utilizing Audio and Visual Data', abstract: 'Nghiên cứu kỹ thuật nhận dạng tiếng nói nghe–nhìn được tối ưu cho tiếng Việt, giải quyết thách thức ít tài nguyên bằng cách kết hợp chuyển động môi với tín hiệu âm thanh.', keywords: ['Nhận dạng tiếng nói', 'Hợp nhất nghe–nhìn', 'Học sâu', 'Tiếng Việt', 'MAPR'] },
    'procs-2024': { title: 'Medicinal plant recognition based on Vision Transformer and BEiT', abstract: 'Ứng dụng Vision Transformer tự giám sát và BEiT để phân loại cây dược liệu với độ chính xác cao hơn so với các kiến trúc CNN truyền thống.', keywords: ['Vision Transformer (ViT)', 'BEiT', 'Nhận dạng thực vật', 'Thị giác máy tính', 'Cây dược liệu'] }
  },
  ko: {
    'exp-outlier-data-annotator': {
      role: '데이터 어노테이터', description: 'LLM의 논리적 추론 능력 학습을 위해 베트남어 수학 문제를 개발했습니다.',
      highlights: ['논리 추론 학습을 위한 베트남어 수학 문제 작성', 'LLM 개발을 위한 문제 품질과 일관성 개선']
    },
    'exp-highbrow-qa-lead': {
      role: 'QA 리드', description: '어노테이터 팀을 감독하고 데이터 품질과 일관성을 보장하는 QA 프로세스를 구현했습니다.',
      highlights: ['데이터 어노테이터 팀을 이끌고 지원', '일관된 고품질 데이터셋을 위한 품질 보증 프로세스 구현', '주석 품질을 모니터링하고 실행 가능한 피드백 제공']
    },
    'exp-highbrow-data-annotator': {
      role: '데이터 어노테이터', description: 'LLM 응답의 정확성과 자연스러움을 높이기 위해 Vietnamese-language datasets를 개발하고 개선했습니다.',
      highlights: ['베트남어 데이터셋 주석 처리 및 개선', 'LLM 응답 품질 향상을 위한 프롬프트 설계 및 검토', '데이터 품질 업무 전반에 일관된 주석 지침 적용']
    },
    'exp-gradients-ai-engineer': {
      role: 'AI 엔지니어', description: 'AI 애플리케이션을 위한 Vietnamese-language data 정제 및 text retrieval workflow에 기여했습니다.',
      highlights: ['mC4 데이터셋의 베트남어 부분 정제', '베트남어 텍스트 검색 시스템 구현 지원']
    },
    'credential-isico-2023': { title: 'ISICO 2023 학술대회 인증서', description: '“Vision Transformer와 BEiT 기반 약용 식물 인식” 논문과 관련된 학술대회 인증서입니다.' },
    'credential-ielts-2024': { title: 'International English Language Testing System (IELTS)', description: '종합 밴드 점수: 7.5.' },
    'credential-fptu-ai-engineer': { title: 'AI 엔지니어 견습 인증서', issuer: 'FPT 대학교', description: 'Gradients Technologies Joint Stock Company에서 AI 엔지니어 견습 과정을 수료하여 FPT 대학교에서 발급한 인증서입니다.' },
    'credential-hugging-face-agents': { description: 'Hugging Face Agents Course를 수료하고 받은 Certificate of Excellence입니다.' },
    'credential-pytorch-basics': { description: 'Coursera 온라인 프로젝트 수료증입니다.' },
    'credential-certnexus-ceet': { description: '응용 기술 윤리를 다루는 6개 강좌로 구성된 Coursera 전문 자격증(Professional Certificate)입니다. CET-110 업계 자격증과는 별개입니다.' },
    'credential-ai-foundations': { description: 'AI 개념과 활용, IBM Watson 챗봇 구축을 다루는 3개 강좌로 구성된 Coursera 전문 과정(Specialization)입니다.' },
    'credential-python-for-everybody': { issuer: '미시간 대학교', description: '자료 구조, 웹 데이터, 데이터베이스, 데이터 시각화 등 Python 프로그래밍을 다루는 5개 강좌로 구성된 Coursera 전문 과정(Specialization)입니다.' },
    'credential-computer-communications': { issuer: '콜로라도 대학교 시스템', description: '네트워크 구조, 프로토콜 설계, TCP/IP를 다루는 4개 강좌로 구성된 Coursera 전문 과정(Specialization)입니다.' },
    'credential-web-design-for-everybody': { issuer: '미시간 대학교', description: 'HTML5, CSS3, JavaScript와 반응형·접근성 웹 디자인을 다루는 5개 강좌로 구성된 Coursera 전문 과정(Specialization)입니다.' },
    'credential-neural-networks': { description: 'Coursera 온라인 강좌 수료증입니다.' },
    'credential-academic-skills': { issuer: '시드니 대학교', description: '대학 학업에 필요한 디지털 리터러시, 문제 해결, 비판적 사고, 의사소통을 다루는 5개 강좌로 구성된 Coursera 전문 과정(Specialization)입니다.' },
    'credential-tensorflow': { description: 'Coursera 온라인 강좌 수료증입니다.' },
    'credential-machine-learning-python': { description: 'Coursera 온라인 강좌 수료증입니다.' },
    'credential-mathematics-ml': { issuer: '임페리얼 칼리지 런던', description: '선형대수와 다변수 미적분을 다루는 Coursera 강좌 2개를 수료했습니다.' },
    'edu-2': { degree: '석사·박사 통합 과정', institution: '성균관대학교', details: '전공: 융합생명공학.', grade: '재학 중' },
    'edu-1': { degree: '학사 학위', institution: 'FPT 대학교', details: '전공: 인공지능.', grade: '최우수' },
    'update-cbbl-2025': { title: '성균관대학교 CBBL 합류', description: '바이오인포매틱스와 AI를 활용한 펩타이드 연구 및 의료 영상을 중심으로 석사·박사 통합 과정을 시작했습니다.' },
    'update-mapr-2025': { title: '베트남어 오디오·비주얼 음성 인식 연구 발표', description: '베트남어 음성 인식을 위해 음향 신호와 입술 움직임을 결합한 동료 심사 연구를 MAPR에서 발표했습니다.' },
    'update-valedictorian-2024': { title: 'FPT 대학교 수석 졸업생 선정', description: '학업 성취와 리더십을 인정받아 공학 및 기술 3기 수석 졸업생으로 선정되었습니다.' },
    'award-fptu-valedictorian-engineering-technology-2024': { organization: 'FPT 대학교', title: '공학 및 기술 3기 수석 졸업생', description: '탁월한 학업 성취와 리더십을 인정받아 공학 및 기술 3기 수석 졸업생으로 선정되었습니다.' },
    'award-fptu-honorable-student-summer-2024': { organization: 'FPT 대학교', title: '2024년 여름학기 우수 학생', description: 'FPT 대학교에서 2024년 여름학기 우수 학생으로 선정되어 표창장을 받았습니다.' },
    'award-fptu-honorable-student-spring-2024': { organization: 'FPT 대학교', title: '2024년 봄학기 우수 학생', description: 'FPT 대학교에서 2024년 봄학기 우수 학생으로 선정되어 표창장을 받았습니다.' },
    'award-fptu-excellent-student-fall-2023': { organization: 'FPT 대학교', title: '2023년 가을학기 최우수 학생', description: 'FPT 대학교에서 2023년 가을학기 최우수 학생으로 선정되어 표창장을 받았습니다.' },
    'award-fptu-excellent-student-spring-2023': { organization: 'FPT 대학교', title: '2023년 봄학기 최우수 학생', description: 'FPT 대학교에서 2023년 봄학기 최우수 학생으로 선정되어 표창장을 받았습니다.' },
    'award-fptu-top-5-major-group-spring-2023': { organization: 'FPT 대학교', title: '2023년 봄학기 계열 상위 5위', description: 'FPT 대학교에서 2023년 봄학기 계열 상위 5위 학생으로 선정되었습니다.' },
    'award-fptu-excellent-student-summer-2022': { organization: 'FPT 대학교', title: '2022년 여름학기 최우수 학생', description: 'FPT 대학교에서 2022년 여름학기 최우수 학생으로 선정되어 표창장을 받았습니다.' },
    'award-fptu-top-5-major-group-summer-2022': { organization: 'FPT 대학교', title: '2022년 여름학기 계열 상위 5위', description: 'FPT 대학교 Student Achievement Awards에서 2022년 여름학기 계열 상위 5위 학생으로 선정되었습니다.' },
    'award-fptu-honorable-student-spring-2022': { organization: 'FPT 대학교', title: '2022년 봄학기 우수 학생', description: 'FPT 대학교에서 2022년 봄학기 우수 학생으로 선정되어 표창장을 받았습니다.' },
    'award-fptu-honorable-student-summer-2021': { organization: 'FPT 대학교', title: '2021년 여름학기 우수 학생', description: 'FPT 대학교에서 2021년 여름학기 우수 학생으로 선정되어 표창장을 받았습니다.' },
    'award-fptu-full-scholarship-2020': { organization: 'FPT 대학교', title: '전액 장학금', description: '띠엔장 영재고등학교 재학 중 FPT 대학교로부터 289,800,000 VND 상당의 전액 장학금을 받았습니다.' },
    'award-30-4-olympic-physics-silver-2019': { organization: '호찌민시 교육훈련국', title: '2019년 30/4 올림픽 경시대회 물리 부문 은메달', description: '호찌민시에서 열린 제25회 30/4 전통 올림픽 경시대회(Kỳ thi Olympic truyền thống 30/4)에 띠엔장 영재고등학교 재학 중 참가하여 11학년 물리 부문 은메달을 수상했습니다.' },
    'award-southern-summer-camp-physics-bronze-2018': { organization: '끼엔장성 교육훈련국', title: '제5회 남부 여름 캠프 물리 부문 동메달', description: '끼엔장성에서 열린 제5회 남부 여름 캠프(Trại hè Phương Nam)에 띠엔장 영재고등학교 재학 중 참가하여 물리 부문 동메달을 수상했습니다.' },
    'award-30-4-olympic-physics-bronze-2018': { organization: '호찌민시 레홍퐁 영재고등학교', title: '2018년 30/4 올림픽 경시대회 물리 부문 동메달', description: '제24회 30/4 올림픽 경시대회(Kỳ thi Olympic 30/4)에서 물리 부문 동메달을 수상했습니다.' },
    'mapr-2025': { title: 'Vietnamese Automatic Speech Recognition Utilizing Audio and Visual Data', abstract: '베트남어에 최적화된 오디오·비주얼 음성 인식 기법을 연구하며, 입술 움직임과 음향 신호를 결합해 저자원 문제를 다룹니다.', keywords: ['음성 인식', '오디오·비주얼 융합', '딥러닝', '베트남어', 'MAPR'] },
    'procs-2024': { title: 'Medicinal plant recognition based on Vision Transformer and BEiT', abstract: '자기지도 Vision Transformer와 BEiT를 적용하여 전통적인 CNN 구조보다 높은 정확도로 약용 식물을 분류합니다.', keywords: ['Vision Transformer (ViT)', 'BEiT', '식물 인식', '컴퓨터 비전', '약용 식물'] }
  }
};

const monthNames = {
  vi: { Jan: 'Tháng 1', Feb: 'Tháng 2', Mar: 'Tháng 3', Apr: 'Tháng 4', May: 'Tháng 5', Jun: 'Tháng 6', Jul: 'Tháng 7', Aug: 'Tháng 8', Sep: 'Tháng 9', Oct: 'Tháng 10', Nov: 'Tháng 11', Dec: 'Tháng 12' },
  ko: { Jan: '1월', Feb: '2월', Mar: '3월', Apr: '4월', May: '5월', Jun: '6월', Jul: '7월', Aug: '8월', Sep: '9월', Oct: '10월', Nov: '11월', Dec: '12월' }
};

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState('en');
  const [preferenceReady, setPreferenceReady] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('language');
    // Restore the saved language only after the English server markup hydrates.
    // oxlint-disable-next-line react/set-state-in-effect
    if (saved && translations[saved]) setLanguage(saved);
    setPreferenceReady(true);
  }, []);

  useEffect(() => {
    if (!preferenceReady) return;
    localStorage.setItem('language', language);
    document.documentElement.lang = language;
  }, [language, preferenceReady]);

  const value = useMemo(() => ({
    language,
    setLanguage,
    // Replaces {placeholders} in the text with the given values.
    t: (key, values) => {
      const text = key.split('.').reduce((result, part) => result?.[part], translations[language]) ?? key;
      return values ? text.replace(/\{(\w+)\}/g, (_, name) => values[name]) : text;
    },
    content: (id, field, fallback) => contentTranslations[language]?.[id]?.[field] ?? fallback,
    formatPeriod: (period) => {
      if (language === 'en') return period;
      const localized = period.replace(/([A-Z][a-z]{2}) (\d{4})/g, (_, month, year) => (
        language === 'ko' ? `${year}년 ${monthNames[language][month]}` : `${monthNames[language][month]} ${year}`
      ));
      return localized
        .replace('Present', language === 'ko' ? '현재' : 'Hiện tại')
        .replace('mos', language === 'ko' ? '개월' : 'tháng')
        .replace('mo', language === 'ko' ? '개월' : 'tháng');
    }
  }), [language]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
