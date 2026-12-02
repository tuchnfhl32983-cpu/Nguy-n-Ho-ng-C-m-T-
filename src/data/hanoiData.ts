export type LandmarkId =
  | 'hoan-kiem'
  | 'van-mieu'
  | 'chua-mot-cot'
  | 'hoang-thanh'
  | 'ho-tay'
  | 'ba-dinh';

export type LandmarkCategory = 'lich-su' | 'van-hoa';

export interface DishDetail {
  id: string;
  name: string;
  landmarkId: LandmarkId;
  landmarkName: string;
  shortDesc: string;
  imageUrl?: string;
  artVariant: 'pho-bo' | 'bun-cha' | 'cha-ca' | 'com-vong' | 'banh-tom' | 'ca-phe-trung';
  flavorProfile: string;
  simpleRecipe: string[];
  howToEnjoy: string;
  famousSpots: {
    name: string;
    address: string;
    priceRange: string;
  }[];
  foodTip: string;
}

export interface LandmarkDetail {
  id: LandmarkId;
  name: string;
  shortNavLabel: string;
  district: string;
  era: string;
  category: LandmarkCategory;
  categoryLabel: string;
  imageUrl?: string;
  artVariant: 'hoan-kiem' | 'van-mieu' | 'chua-mot-cot' | 'hoang-thanh' | 'ho-tay' | 'ba-dinh';
  highlightSpot: string;
  mustTryDishName: string;
  summary: string;
  historyCulture: {
    overview: string;
    architectureNote: string;
    funFact: string;
    timelineYear: string;
  };
  travelTips: {
    bestTime: string;
    openingHours: string;
    ticketInfo: string;
    studentTips: string[];
  };
  dishId: string;
  model3DSubtitle: string;
  model3DHighlights: string[];
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  relatedLandmark: string;
}

export const HERO_IMAGE_URL = '/src/assets/images/hero_hanoi_hoan_kiem_1796194919541.jpg';

export const DISHES: DishDetail[] = [
  {
    id: 'pho-bo',
    name: 'Phở Bò Hà Nội',
    landmarkId: 'hoan-kiem',
    landmarkName: 'Hồ Hoàn Kiếm & Phố Cổ',
    shortDesc: 'Nước dùng ninh xương thanh ngọt, bánh phở mềm mượt cùng thịt bò tái chín thơm lừng mùi quế hồi.',
    imageUrl: '/src/assets/images/food_pho_bo_hanoi_1796194920922.jpg',
    artVariant: 'pho-bo',
    flavorProfile:
      'Nước dùng trong veo nhưng đậm đà vị ngọt tự nhiên từ xương ống bò ninh 10–12 tiếng, thoảng hương thảo quả, hoa hồi, quế chi và gừng nướng cháy cạnh. Sợi bánh phở dẻo mềm hòa quyện cùng thịt bò tái mềm hồng và hành lá chần xanh mướt.',
    simpleRecipe: [
      'Nướng thơm 1 củ gừng, 2 củ hành tím cùng hoa hồi, quế thanh và thảo quả.',
      'Chần sơ 1 kg xương ống bò rồi cho vào nồi ninh liu riu với nước sạch và gia vị nướng khoảng 3–4 tiếng (bản nhanh tại nhà), vớt bọt liên tục để nước trong.',
      'Nêm nước mắm ngon, muối hạt và một chút đường phèn cho dịu vị.',
      'Trụng bánh phở tươi qua nước sôi, xếp thịt thăn bò thái mỏng lên trên, rắc hành lá, rau mùi rồi chan nước dùng đang sôi sùng sục.',
    ],
    howToEnjoy:
      'Người Hà Nội thường ăn phở nóng vào buổi sáng sớm, vắt thêm lát chanh tươi, vài lát ớt đỏ hoặc tương ớt băm, và không thể thiếu đĩa quẩy giòn rụm chấm trực tiếp vào nước dùng.',
    famousSpots: [
      {
        name: 'Phở Gia Truyền Bát Đàn',
        address: '49 Bát Đàn, Quận Hoàn Kiếm',
        priceRange: '55.000đ – 70.000đ',
      },
      {
        name: 'Phở Thìn Bờ Hồ',
        address: '61 Đinh Tiên Hoàng, Quận Hoàn Kiếm',
        priceRange: '50.000đ – 65.000đ',
      },
    ],
    foodTip: 'Nên đi ăn trước 8h30 sáng để thưởng thức nồi nước dùng đầu ngày đậm ngọt nhất và tránh xếp hàng quá lâu.',
  },
  {
    id: 'bun-cha',
    name: 'Bún Chả Hà Nội',
    landmarkId: 'van-mieu',
    landmarkName: 'Văn Miếu - Quốc Tử Giám',
    shortDesc: 'Chả viên và ba chỉ nướng than hoa thơm phức ngâm trong bát nước chấm chua ngọt cùng đu đủ xanh giòn.',
    imageUrl: '/src/assets/images/food_bun_cha_hanoi_1796194922672.jpg',
    artVariant: 'bun-cha',
    flavorProfile:
      'Sự cân bằng hoàn hảo giữa vị khói than hoa quyến rũ từ thịt lợn ướp hành tỏi nước mắm, vị chua thanh dịu nhẹ của dấm bỗng, đường, tỏi ớt trong bát nước chấm ấm cùng độ giòn sần sật của nộm đu đủ xanh và cà rốt.',
    simpleRecipe: [
      'Ướp thịt ba chỉ thái mỏng và thịt nạc vai băm với hành khô băm, tỏi, nước mắm ngon, tiêu xay và chút nước hàng trong 30 phút.',
      'Nặn chả viên dẹt, kẹp vỉ nướng trên than hoa (hoặc nồi chiên không dầu 190°C trong 15 phút) đến khi xém cạnh vàng ruộm.',
      'Pha nước chấm theo tỉ lệ: 1 mắm : 1 đường : 1 giấm : 4 nước ấm, thêm tỏi ớt băm và lát đu đủ xanh ngâm giấm.',
      'Bày bún lá hoặc bún rối trắng tinh cùng rổ rau sống kinh giới, xà lách, tía tô và nem cua bể chiên giòn.',
    ],
    howToEnjoy:
      'Gắp một đũa bún tươi và rau sống, nhúng nhẹ vào bát nước chấm ấm có thịt nướng xém cạnh rồi thưởng thức cùng một miếng nem rán giòn tan.',
    famousSpots: [
      {
        name: 'Bún Chả Hương Liên',
        address: '24 Lê Văn Hưu, Quận Hai Bà Trưng',
        priceRange: '50.000đ – 75.000đ',
      },
      {
        name: 'Bún Chả Sinh Từ',
        address: '57 Nguyễn Khuyến, Quận Đống Đa (gần Văn Miếu)',
        priceRange: '45.000đ – 65.000đ',
      },
    ],
    foodTip: 'Bún chả chuẩn vị Hà Nội là món ăn trưa lý tưởng (từ 10h30 đến 14h00) sau khi tham quan Văn Miếu.',
  },
  {
    id: 'cha-ca',
    name: 'Chả Cá Lã Vọng',
    landmarkId: 'chua-mot-cot',
    landmarkName: 'Chùa Một Cột',
    shortDesc: 'Cá lăng tẩm nghệ riềng mẻ chiên xèo xèo trên chảo nóng cùng thì là, hành hoa ăn kèm bún và mắm tôm.',
    imageUrl: '/src/assets/images/food_cha_ca_1796195531141.jpg',
    artVariant: 'cha-ca',
    flavorProfile:
      'Thịt cá lăng chắc ngọt, không xương dăm, vàng ươm màu nghệ tươi, dậy mùi thơm nồng nàn của riềng, mẻ và tinh dầu thì là xanh mướt vừa chín tới trên chảo mỡ nóng hổi.',
    simpleRecipe: [
      'Cá lăng phi lê cắt miếng vuông vừa ăn, ướp với nước cốt riềng, nghệ giã nhỏ, 1 thìa mẻ, mắm tôm loãng và hạt tiêu trong 1 tiếng.',
      'Nướng hoặc áp chảo sơ miếng cá cho săn lại và vàng đều hai mặt.',
      'Đặt chảo nhỏ lên bếp tại bàn, cho ít dầu ăn, phi thơm hành hoa chẻ dọc và thật nhiều rau thì là rồi trút cá vào đảo nóng.',
      'Pha mắm tôm với chanh tươi, đường, rượu trắng và ớt đánh bông sủi tăm trắng.',
    ],
    howToEnjoy:
      'Gắp cá nóng từ chảo cùng thì là và hành lá cho vào bát bún rối, rắc lạc rang giã dập, thêm vài lát rau thơm và rưới chút mắm tôm đánh bông chua cay.',
    famousSpots: [
      {
        name: 'Chả Cá Lã Vọng Truyền Thống',
        address: '14 Phố Chả Cá, Quận Hoàn Kiếm',
        priceRange: '150.000đ – 220.000đ',
      },
      {
        name: 'Chả Cá Thăng Long',
        address: '21 Đường Thành, Quận Hoàn Kiếm',
        priceRange: '130.000đ – 180.000đ',
      },
    ],
    foodTip: 'Nếu không ăn được mắm tôm, bạn hoàn toàn có thể xin nhà hàng nước mắm tỏi ớt pha chua ngọt vẫn rất ngon.',
  },
  {
    id: 'com-vong',
    name: 'Cốm Làng Vòng',
    landmarkId: 'hoang-thanh',
    landmarkName: 'Hoàng Thành Thăng Long',
    shortDesc: 'Hạt nếp cái hoa vàng non dẻo thơm hương sữa lúa mới, gói trong lá sen xanh thanh tao của mùa thu Hà Nội.',
    imageUrl: '/src/assets/images/food_com_lang_vong_1796195532781.jpg',
    artVariant: 'com-vong',
    flavorProfile:
      'Vị ngọt thanh mát dịu dàng như sữa non của lúa nếp vừa uốn câu, mềm dẻo mà vẫn giữ độ dai nhẹ, quyện mùi thơm ngai ngái thanh khiết của lá sen tươi và rơm nếp mới.',
    simpleRecipe: [
      'Chọn lúa nếp cái hoa vàng còn non (sữa lúa vẫn mềm), tuốt lấy hạt rồi đãi sạch hạt lép.',
      'Rang nhẹ nhàng trên chảo gang dày với lửa nhỏ đều tay khoảng 25–30 phút để hạt nếp chín dẻo mà không vỡ.',
      'Cho cốm vào cối giã nhẹ nhàng theo nhịp đều (giã từ 5–7 lần) để tách vỏ trấu, sàng sảy sạch vỏ.',
      'Vẩy chút nước lá dứa hoặc nước lọc sạch cho cốm hồi ẩm rồi gói kín bằng lá sen tươi buộc lạt rơm.',
    ],
    howToEnjoy:
      'Lấy từng nhúm nhỏ cốm bằng đầu ngón tay, nhai thật chậm để cảm nhận vị ngọt sữa lan tỏa, thưởng thức cùng chuối tiêu trứng cuốc chín thơm hoặc nhấp ngụm trà sen ấm.',
    famousSpots: [
      {
        name: 'Làng Cốm Vòng (Phố Trần Thái Tông)',
        address: 'Ngõ 63 Xuân Thủy / Làng Vòng, Quận Cầu Giấy',
        priceRange: '60.000đ – 120.000đ / gói',
      },
      {
        name: 'Cốm Hàng Than (Bánh Cốm Nguyên Ninh)',
        address: '11 Hàng Than, Quận Ba Đình',
        priceRange: '8.000đ – 12.000đ / chiếc bánh cốm',
      },
    ],
    foodTip: 'Cốm tươi ngon nhất vào mùa thu (tháng 8–10 âm lịch); nên mua cốm bọc lá sen trong ngày và không bỏ tủ lạnh làm cứng hạt.',
  },
  {
    id: 'banh-tom',
    name: 'Bánh Tôm Hồ Tây',
    landmarkId: 'ho-tay',
    landmarkName: 'Hồ Tây & Chùa Trấn Quốc',
    shortDesc: 'Bánh bột mì chiên phồng vàng giòn rụm ôm lấy con tôm đất Hồ Tây đỏ au, chấm mắm chua ngọt ăn cùng rau sống.',
    imageUrl: '/src/assets/images/food_banh_tom_1796195532742.jpg',
    artVariant: 'banh-tom',
    flavorProfile:
      'Lớp vỏ bột khoai lang và bột mì giòn tan rôm rốp bên ngoài nhưng bùi mềm bên trong, hòa cùng vị ngọt đậm của tôm tươi nguyên vỏ giòn, cân bằng hoàn hảo với nước chấm dưa góp thanh mát.',
    simpleRecipe: [
      'Trộn 150g bột mì, 50g bột gạo, chút bột nghệ, muối và nước lọc thành hỗn hợp sền sệt; thái sợi nhỏ khoai lang vàng trộn chung.',
      'Tôm tươi cắt râu, rửa sạch, ướp chút hạt nêm và tiêu.',
      'Múc từng muỗng bột và khoai lang lên khuôn, xếp 1–2 con tôm lên mặt rồi thả vào chảo dầu nóng chiên ngập dầu.',
      'Chiên lửa vừa đến khi bánh phồng vàng ruộm thì vớt ra giấy thấm dầu, ăn kèm nước mắm chua ngọt có đu đủ bào mỏng.',
    ],
    howToEnjoy:
      'Cắt miếng bánh tôm nóng hổi, cuốn cùng lá xà lách và rau thơm rồi chấm ngập vào bát nước mắm tỏi ớt chua ngọt có lát đu đủ giòn.',
    famousSpots: [
      {
        name: 'Nhà hàng Bánh Tôm Hồ Tây',
        address: 'Số 1 Đường Thanh Niên, Quận Tây Hồ',
        priceRange: '50.000đ – 110.000đ',
      },
      {
        name: 'Bánh Tôm Cô Ầm (Ngõ Đồng Xuân)',
        address: 'Ngõ Đồng Xuân, Quận Hoàn Kiếm',
        priceRange: '35.000đ – 60.000đ',
      },
    ],
    foodTip: 'Thời điểm tuyệt nhất để ăn bánh tôm là khoảng 16h30–18h00 bên bờ Hồ Tây khi hoàng hôn buông xuống mặt nước.',
  },
  {
    id: 'ca-phe-trung',
    name: 'Cà Phê Trứng Giảng',
    landmarkId: 'ba-dinh',
    landmarkName: 'Lăng Bác & Ba Đình',
    shortDesc: 'Lớp kem trứng đánh bông béo ngậy thơm vani phủ lên nền cà phê phin đậm đà ấm nóng.',
    imageUrl: '/src/assets/images/food_ca_phe_trung_1796195532468.jpg',
    artVariant: 'ca-phe-trung',
    flavorProfile:
      'Lớp bọt kem trứng vàng ươm sánh mịn như tiramisu tan chảy, không hề tanh mà thơm lừng hương mật ong và vani, cân bằng với vị đắng thanh của cà phê phin rang mộc bên dưới.',
    simpleRecipe: [
      'Pha 1 phin cà phê đen đậm đặc (khoảng 40ml) giữ nóng trong tách nhỏ đặt vào bát nước ấm.',
      'Tách lấy 2 lòng đỏ trứng gà tươi, thêm 2 thìa sữa đặc và vài giọt mật ong hoặc tinh chất vani.',
      'Dùng máy đánh trứng đánh tốc độ cao khoảng 5–7 phút cho đến khi hỗn hợp bông mịn, nhấc que đánh thấy tạo chóp mềm là đạt.',
      'Rót nhẹ nhàng lớp kem trứng lên trên tách cà phê đen nóng, rắc chút bột ca cao lên mặt.',
    ],
    howToEnjoy:
      'Dùng thìa nhỏ múc nhẹ lớp kem trứng béo mịn hòa cùng một ít cà phê phía dưới, hoặc nghiêng nhẹ cốc để dòng cà phê ấm đi qua lớp kem mát ngọt.',
    famousSpots: [
      {
        name: 'Café Giảng (Cơ sở gốc)',
        address: '39 Nguyễn Hữu Huân, Quận Hoàn Kiếm',
        priceRange: '35.000đ – 50.000đ',
      },
      {
        name: 'Café Đinh',
        address: 'Tầng 2, 13 Đinh Tiên Hoàng, Quận Hoàn Kiếm',
        priceRange: '30.000đ – 45.000đ',
      },
    ],
    foodTip: 'Với học sinh không quen uống cà phê đậm, bạn có thể gọi ca cao trứng hoặc matcha trứng nóng — giữ trọn lớp kem trứng huyền thoại mà rất dễ uống.',
  },
];

export const LANDMARKS: LandmarkDetail[] = [
  {
    id: 'hoan-kiem',
    name: 'Hồ Hoàn Kiếm & Phố Cổ',
    shortNavLabel: 'Hồ Hoàn Kiếm',
    district: 'Quận Hoàn Kiếm',
    era: 'Thế kỷ XV',
    category: 'van-hoa',
    categoryLabel: 'Không gian văn hóa',
    imageUrl: HERO_IMAGE_URL,
    artVariant: 'hoan-kiem',
    highlightSpot: 'Tháp Rùa, Cầu Thê Húc, Đền Ngọc Sơn & 36 Phố Phường',
    mustTryDishName: 'Phở Bò Hà Nội',
    summary: 'Trái tim xanh giữa lòng Thủ đô, gắn liền với truyền thuyết vua Lê Lợi trả gươm báu cho Rùa Thần.',
    historyCulture: {
      overview:
        'Hồ Hoàn Kiếm (Hồ Gươm) là biểu tượng thiêng liêng của Thủ đô Hà Nội. Tương truyền vào thế kỷ XV, sau khi đánh tan giặc Minh, vua Lê Thái Tổ dạo thuyền trên hồ Lục Thủy thì Rùa Vàng nổi lên đòi lại thanh gươm thần Thuận Thiên. Từ đó hồ mang tên Hoàn Kiếm (trả gươm). Bao quanh hồ là Cầu Thê Húc sơn son cong vút dẫn vào Đền Ngọc Sơn, Tháp Bút và Đài Nghiên.',
      architectureNote:
        'Tháp Rùa nằm trên gò đất nhỏ giữa hồ có kiến trúc giao thoa độc đáo gồm 3 tầng với cửa vòm kiểu Gothic kết hợp mái cong truyền thống Việt Nam. Cầu Thê Húc gồm 15 nhịp gỗ sơn đỏ rực mang ý nghĩa "nơi ánh sáng ban mai đậu lại".',
      funFact:
        'Khu vực quanh hồ vào cuối tuần (tối thứ Sáu đến Chủ nhật) trở thành phố đi bộ nhộn nhịp với các trò chơi dân gian như ô ăn quan, kéo co, nhảy sạp dành cho học sinh và du khách.',
      timelineYear: 'Năm 1428',
    },
    travelTips: {
      bestTime: 'Sáng sớm (6h00–8h30) hoặc cuối tuần khi có Phố đi bộ Hồ Gươm.',
      openingHours: 'Mở cửa tự do cả ngày (Đền Ngọc Sơn: 7h00 – 18h00)',
      ticketInfo: 'Tham quan bờ hồ miễn phí · Vé vào Đền Ngọc Sơn: 30.000đ (Học sinh giảm 50%)',
      studentTips: [
        'Mang thẻ học sinh/sinh viên để được giảm giá vé vào Đền Ngọc Sơn.',
        'Đi bộ theo vòng hồ dài khoảng 1,7 km để check-in đủ Tháp Bút, Cầu Thê Húc và tượng đài Lý Thái Tổ.',
        'Thưởng thức kem Tràng Tiền hoặc một bát phở nóng ở phố cổ ngay kế bên.',
      ],
    },
    dishId: 'pho-bo',
    model3DSubtitle: 'Mô hình 3D Tháp Rùa, Cầu Thê Húc và Đền Ngọc Sơn soi bóng mặt hồ xanh',
    model3DHighlights: ['Tháp Rùa 3 tầng mái cong', 'Cầu Thê Húc sơn đỏ 15 nhịp', 'Mặt hồ Lục Thủy & cây liễu'],
  },
  {
    id: 'van-mieu',
    name: 'Văn Miếu - Quốc Tử Giám',
    shortNavLabel: 'Văn Miếu',
    district: 'Quận Đống Đa',
    era: 'Năm 1070',
    category: 'lich-su',
    categoryLabel: 'Di tích lịch sử',
    imageUrl: '/src/assets/images/landmark_van_mieu_1796194919539.jpg',
    artVariant: 'van-mieu',
    highlightSpot: 'Khuê Văn Các, Giếng Thiên Quang & 82 Bia Tiến Sĩ',
    mustTryDishName: 'Bún Chả Hà Nội',
    summary: 'Trường đại học đầu tiên của Việt Nam, biểu tượng của truyền thống hiếu học và tôn sư trọng đạo nghìn đời.',
    historyCulture: {
      overview:
        'Được xây dựng năm 1070 dưới triều vua Lý Thánh Tông và mở trường Quốc Tử Giám năm 1076 dưới triều vua Lý Nhân Tông, Văn Miếu là trung tâm giáo dục Nho học cao cấp nhất của Việt Nam suốt hơn 700 năm. Nơi đây thờ Chu Văn An – người thầy mẫu mực của muôn đời, cùng 82 tấm bia đá khắc tên 1.304 vị tiến sĩ đỗ đạt từ năm 1442 đến 1779.',
      architectureNote:
        'Khuê Văn Các (Gác vẻ đẹp sao Khuê) dựng năm 1805 là biểu tượng chính thức của Thủ đô Hà Nội: tầng trên bằng gỗ sơn son thếp vàng có 4 cửa sổ tròn tượng trưng cho sao Khuê tỏa sáng, đặt trên 4 trụ gạch vuông vững chãi.',
      funFact:
        '82 bia Tiến sĩ tại Văn Miếu - Quốc Tử Giám đã được UNESCO ghi danh là Di sản Tư liệu Thế giới thuộc Chương trình Ký ức Thế giới (năm 2011).',
      timelineYear: 'Năm 1070',
    },
    travelTips: {
      bestTime: 'Buổi sáng (8h00–10h30) để chụp ảnh ánh nắng xuyên qua vòm cây cổ thụ.',
      openingHours: '8h00 – 17h00 hàng ngày (kể cả ngày lễ)',
      ticketInfo: 'Người lớn: 70.000đ · Học sinh, sinh viên có thẻ: 35.000đ · Dưới 16 tuổi: Miễn phí',
      studentTips: [
        'Không xoa đầu rùa đá để bảo vệ di sản nghìn năm tuổi.',
        'Tham gia trải nghiệm in tranh khắc gỗ hoặc xin chữ ông đồ vào dịp đầu xuân.',
        'Dọc đường Văn Miếu và Nguyễn Khuyến có nhiều quán bún chả trứ danh rất hợp túi tiền học sinh.',
      ],
    },
    dishId: 'bun-cha',
    model3DSubtitle: 'Mô hình 3D Khuê Văn Các với cửa sổ tròn mặt trời và Giếng Thiên Quang',
    model3DHighlights: ['Khuê Văn Các hai tầng', 'Cửa sổ tròn tia sáng sao Khuê', 'Hồ Thiên Quang & Bia Tiến sĩ'],
  },
  {
    id: 'chua-mot-cot',
    name: 'Chùa Một Cột (Diên Hựu Tự)',
    shortNavLabel: 'Chùa Một Cột',
    district: 'Quận Ba Đình',
    era: 'Năm 1049',
    category: 'lich-su',
    categoryLabel: 'Di tích lịch sử',
    imageUrl: '/src/assets/images/landmark_chua_mot_cot_1796194918789.jpg',
    artVariant: 'chua-mot-cot',
    highlightSpot: 'Đài Liên Hoa trên cột đá đơn & Hồ sen Linh Chiểu',
    mustTryDishName: 'Chả Cá Lã Vọng',
    summary: 'Ngôi chùa có kiến trúc độc đáo nhất châu Á, tựa như đóa hoa sen thanh khiết vươn lên giữa mặt hồ.',
    historyCulture: {
      overview:
        'Chùa Một Cột (tên chữ là Diên Hựu Tự, nghĩa là "phước lành dài lâu") được xây dựng năm 1049 dưới thời vua Lý Thái Tông. Tương truyền nhà vua chiêm bao thấy Phật Bà Quan Âm ngự trên tòa sen dắt tay mình lên đài, nên sau khi tỉnh mộng đã cho dựng ngôi chùa gỗ hình đóa sen đặt trên một trụ đá giữa hồ Linh Chiểu.',
      architectureNote:
        'Toàn bộ ngôi điện thờ hình vuông đặt trên một trụ đá đường kính 1,2m gồm 2 khúc chồng khít lên nhau, bên dưới tỏa hệ thống thanh gỗ bắc chéo như cánh sen nâng đỡ đài thờ, mái ngói mũi hài uốn cong bốn góc.',
      funFact:
        'Năm 2012, Tổ chức Kỷ lục châu Á đã xác lập Chùa Một Cột là "Ngôi chùa có kiến trúc độc đáo nhất châu Á".',
      timelineYear: 'Năm 1049',
    },
    travelTips: {
      bestTime: 'Mùa hè (tháng 5–7) khi hoa sen nở rộ quanh hồ Linh Chiểu, hoặc sáng sớm trời mát.',
      openingHours: '7h00 – 18h00 hàng ngày',
      ticketInfo: 'Miễn phí hoàn toàn cho công dân Việt Nam và học sinh',
      studentTips: [
        'Mặc trang phục lịch sự, kín đáo (áo có tay, quần hoặc váy dài quá đầu gối) vì nằm trong khu vực di tích trang nghiêm.',
        'Kết hợp tham quan cùng Lăng Bác và Bảo tàng Hồ Chí Minh chỉ cách vài bước đi bộ.',
        'Quan sát kỹ hệ thống kèo gỗ đỡ dưới sàn chùa — một kiệt tác cơ học cổ truyền.',
      ],
    },
    dishId: 'cha-ca',
    model3DSubtitle: 'Mô hình 3D Đài Liên Hoa thanh tao vươn lên từ trụ đá giữa hồ sen',
    model3DHighlights: ['Trụ đá đơn giữa hồ Linh Chiểu', 'Hệ vì kèo gỗ hình cánh sen', 'Bốn góc mái đao cong vút'],
  },
  {
    id: 'hoang-thanh',
    name: 'Hoàng Thành Thăng Long',
    shortNavLabel: 'Hoàng Thành',
    district: 'Quận Ba Đình',
    era: 'Thế kỷ XI – XIX',
    category: 'lich-su',
    categoryLabel: 'Di tích lịch sử',
    imageUrl: '/src/assets/images/landmark_hoang_thanh_1796194919818.jpg',
    artVariant: 'hoang-thanh',
    highlightSpot: 'Cổng Đoan Môn 5 cửa vòm, Điện Kính Thiên & Cột cờ Hà Nội',
    mustTryDishName: 'Cốm Làng Vòng',
    summary: 'Di sản Văn hóa Thế giới UNESCO, nơi lưu giữ dấu ấn 13 thế kỷ kinh đô Thăng Long hào hùng.',
    historyCulture: {
      overview:
        'Hoàng thành Thăng Long là quần thể di tích lịch sử quan trọng bậc nhất gắn với lịch sử kinh thành Thăng Long từ thời tiền Thăng Long (thế kỷ VII) xuyên suốt các triều đại Lý, Trần, Lê, Mạc và Nguyễn. Khu khảo cổ 18 Hoàng Diệu còn lưu giữ hàng triệu hiện vật gốm sứ, gạch ngói và nền móng cung điện chồng xếp qua nhiều tầng văn hóa.',
      architectureNote:
        'Đoan Môn là cổng thành đồ sộ dẫn vào Cấm thành, xây bằng đá vồ và gạch vồ với 5 cửa vòm cuốn (cửa chính giữa cao nhất dành cho nhà vua). Phía trên lầu Đoan Môn là Vọng lâu hai tầng mái ngói uy nghi.',
      funFact:
        'Hoàng thành Thăng Long được UNESCO công nhận là Di sản Văn hóa Thế giới vào đúng dịp Đại lễ 1.000 năm Thăng Long – Hà Nội (năm 2010).',
      timelineYear: 'Năm 1010',
    },
    travelTips: {
      bestTime: 'Buổi sáng (8h30–11h00) hoặc chiều muộn để tham quan khu di tích khảo cổ và tour đêm.',
      openingHours: '8h00 – 17h00 (Thứ Ba đến Chủ nhật)',
      ticketInfo: 'Người lớn: 100.000đ · Học sinh/Sinh viên (có thẻ): 50.000đ · Dưới 16 tuổi: Miễn phí',
      studentTips: [
        'Nhớ ghé khu khảo cổ 18 Hoàng Diệu để tận mắt nhìn các tầng địa tầng lịch sử từ thời Đại La đến thời Lê.',
        'Trèo lên thềm Rồng đá Điện Kính Thiên có tuổi đời hơn 500 năm.',
        'Trên đường Hoàng Diệu mùa thu thường có những gánh hàng hoa và cốm Làng Vòng gói lá sen rất thơ mộng.',
      ],
    },
    dishId: 'com-vong',
    model3DSubtitle: 'Mô hình 3D Đoan Môn 5 cửa vòm đá cổ kính cùng Vọng lâu hai tầng',
    model3DHighlights: ['5 cửa vòm cuốn gạch đá cổ', 'Vọng lâu hai tầng mái ngói', 'Sân hành lễ Cấm thành xanh mát'],
  },
  {
    id: 'ho-tay',
    name: 'Hồ Tây & Chùa Trấn Quốc',
    shortNavLabel: 'Hồ Tây',
    district: 'Quận Tây Hồ',
    era: 'Thế kỷ VI',
    category: 'van-hoa',
    categoryLabel: 'Không gian văn hóa',
    imageUrl: '/src/assets/images/landmark_ho_tay_1796195531854.jpg',
    artVariant: 'ho-tay',
    highlightSpot: 'Bảo tháp Lục Độ Đài Sen 11 tầng, Đường Thanh Niên & Đầm Sen',
    mustTryDishName: 'Bánh Tôm Hồ Tây',
    summary: 'Hồ nước tự nhiên lớn nhất Thủ đô cùng ngôi cổ tự 1.500 năm tuổi soi bóng rực rỡ mỗi chiều hoàng hôn.',
    historyCulture: {
      overview:
        'Hồ Tây rộng hơn 500 ha là một nhánh cũ của sông Hồng còn sót lại, gắn với nhiều truyền thuyết dân gian như Trâu Vàng và Đầm Xác Cáo. Trên bán đảo phía Đông của hồ là Chùa Trấn Quốc – ngôi chùa cổ nhất Thăng Long – Hà Nội, khởi dựng từ năm 541 dưới thời vua Lý Nam Đế với tên gọi ban đầu là chùa Khai Quốc.',
      architectureNote:
        'Điểm nhấn kiến trúc nổi bật nhất của Chùa Trấn Quốc là Bảo tháp Lục Độ Đài Sen cao 15m gồm 11 tầng hình lục giác; mỗi tầng tháp có 6 ô cửa vòm đặt tượng Phật A Di Đà bằng đá quý trắng tinh xảo, đỉnh tháp là đài sen chín tầng.',
      funFact:
        'Trong khuôn viên Chùa Trấn Quốc có cây Bồ Đề do Tổng thống Ấn Độ Rajendra Prasad tặng năm 1959, chiết từ cây Bồ Đề thiêng nơi Đức Phật thành đạo.',
      timelineYear: 'Năm 541',
    },
    travelTips: {
      bestTime: 'Chiều muộn (16h30–18h15) để đón gió hồ và ngắm hoàng hôn đẹp nhất Hà Nội.',
      openingHours: 'Chùa Trấn Quốc: 7h30 – 18h00 hàng ngày',
      ticketInfo: 'Tham quan miễn phí hoàn toàn',
      studentTips: [
        'Học sinh có thể đạp xe một vòng quanh Hồ Tây (khoảng 17 km) vào sáng cuối tuần.',
        'Đường Thanh Niên ngăn cách Hồ Tây và Hồ Trúc Bạch là cung đường dạo bộ rợp bóng phượng vĩ tuyệt đẹp.',
        'Thưởng thức Bánh tôm Hồ Tây nóng giòn ngay đầu đường Thanh Niên.',
      ],
    },
    dishId: 'banh-tom',
    model3DSubtitle: 'Mô hình 3D Bảo tháp Lục Độ Đài Sen 11 tầng vươn cao trên bán đảo Hồ Tây',
    model3DHighlights: ['Bảo tháp 11 tầng hình lục giác', 'Đài sen chín tầng trên đỉnh', 'Cầu đá dẫn ra bán đảo Hồ Tây'],
  },
  {
    id: 'ba-dinh',
    name: 'Lăng Bác & Quảng trường Ba Đình',
    shortNavLabel: 'Quảng trường Ba Đình',
    district: 'Quận Ba Đình',
    era: 'Năm 1945 – 1975',
    category: 'lich-su',
    categoryLabel: 'Di tích lịch sử',
    imageUrl: '/src/assets/images/landmark_ba_dinh_1796195530296.jpg',
    artVariant: 'ba-dinh',
    highlightSpot: 'Lăng Chủ tịch Hồ Chí Minh, Phủ Chủ tịch & Nhà sàn Bác Hồ',
    mustTryDishName: 'Cà Phê Trứng Giảng',
    summary: 'Quảng trường lịch sử nơi Chủ tịch Hồ Chí Minh đọc Bản Tuyên ngôn Độc lập khai sinh nước Việt Nam Dân chủ Cộng hòa.',
    historyCulture: {
      overview:
        'Ngày 2/9/1945, tại Quảng trường Ba Đình lịch sử, Chủ tịch Hồ Chí Minh đã đọc Bản Tuyên ngôn Độc lập thiêng liêng trước hàng chục vạn đồng bào. Công trình Lăng Chủ tịch Hồ Chí Minh được khánh thành năm 1975 với vật liệu đá quý gửi về từ mọi miền Tổ quốc, trở thành nơi hội tụ tình cảm kính yêu của nhân dân Việt Nam và bạn bè quốc tế.',
      architectureNote:
        'Lăng có chiều cao 21,6m gồm 3 lớp kiến trúc vững chãi lấy cảm hứng từ ngôi nhà sàn truyền thống và đài hoa sen nở, bao quanh bởi 20 cột đá granite xám uy nghiêm và 168 ô cỏ xanh mướt chia lối đi trang trọng.',
      funFact:
        'Mỗi ngày vào 6h00 sáng (mùa hè) hoặc 6h30 sáng (mùa đông) và 21h00 tối, tại Quảng trường Ba Đình đều diễn ra lễ Thượng cờ và Hạ cờ vô cùng trang nghiêm.',
      timelineYear: '02/09/1945',
    },
    travelTips: {
      bestTime: 'Sáng sớm dự lễ Thượng cờ (6h00) hoặc vào Lăng viếng Bác từ 7h30–10h30.',
      openingHours: 'Mở cửa viếng Lăng: Thứ Ba, Tư, Năm, Bảy, Chủ nhật (7h30 – 10h30)',
      ticketInfo: 'Miễn phí đối với công dân Việt Nam và học sinh',
      studentTips: [
        'Chuẩn bị trang phục chỉnh tề, giữ trật tự và không mang thiết bị quay phim chụp ảnh vào trong Lăng.',
        'Đừng bỏ lỡ khu Di tích Phủ Chủ tịch và Nhà sàn Bác Hồ với ao cá và hàng cây vú sữa phía sau Lăng.',
        'Sau khi tham quan, có thể ghé phố cổ thưởng thức một ly cà phê trứng hoặc ca cao trứng nóng.',
      ],
    },
    dishId: 'ca-phe-trung',
    model3DSubtitle: 'Mô hình 3D Lăng Chủ tịch Hồ Chí Minh uy nghiêm bên thảm cỏ xanh Quảng trường Ba Đình',
    model3DHighlights: ['Mặt tiền hàng cột granite vững chãi', 'Mái 3 tầng kiểu đài sen cách điệu', 'Quảng trường 168 ô cỏ xanh'],
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: 'Công trình kiến trúc nào tại Văn Miếu - Quốc Tử Giám được chọn làm biểu tượng chính thức của Thủ đô Hà Nội?',
    options: ['Cầu Thê Húc', 'Khuê Văn Các', 'Tháp Bút', 'Cổng Đoan Môn'],
    correctIndex: 1,
    explanation:
      'Khuê Văn Các (xây dựng năm 1805) với cửa sổ tròn tỏa tia sáng tượng trưng cho sao Khuê tỏa sáng là biểu tượng chính thức của Hà Nội.',
    relatedLandmark: 'Văn Miếu - Quốc Tử Giám',
  },
  {
    id: 2,
    question: 'Ngôi chùa cổ nào ở Hà Nội nổi tiếng với kiến trúc tựa như một đóa sen đặt trên một trụ đá giữa hồ Linh Chiểu?',
    options: ['Chùa Trấn Quốc', 'Chùa Quán Sứ', 'Chùa Một Cột (Diên Hựu Tự)', 'Chùa Hương'],
    correctIndex: 2,
    explanation:
      'Chùa Một Cột được xây dựng năm 1049 thời Lý Thái Tông với hình dáng như một đài sen vươn lên từ mặt hồ trên một cột đá duy nhất.',
    relatedLandmark: 'Chùa Một Cột',
  },
  {
    id: 3,
    question: 'Món ăn truyền thống nào của Hà Nội sử dụng cá lăng tẩm nghệ riềng mẻ, ăn nóng trên chảo cùng thật nhiều thì là và hành hoa?',
    options: ['Bún thang', 'Chả cá Lã Vọng', 'Phở cuốn Ngũ Xã', 'Bún đậu mắm tôm'],
    correctIndex: 1,
    explanation:
      'Chả cá Lã Vọng là món đặc sản nổi tiếng có nguồn gốc từ gia đình họ Đoàn ở phố Chả Cá (phố Hàng Sơn cũ), không thể thiếu rau thì là và hành hoa.',
    relatedLandmark: 'Phố Cổ Hà Nội',
  },
  {
    id: 4,
    question: 'Loại lúa nếp nào được người dân Làng Vòng (Cầu Giấy) chọn để làm nên món Cốm trứ danh mùa thu Hà Nội?',
    options: ['Nếp cẩm Điện Biên', 'Nếp cái hoa vàng', 'Gạo tám xoan Hải Hậu', 'Gạo ST25'],
    correctIndex: 1,
    explanation:
      'Cốm Làng Vòng ngon nhất phải làm từ những bông lúa nếp cái hoa vàng còn non, giữ được vị ngọt thanh của sữa lúa và mùi thơm gói lá sen.',
    relatedLandmark: 'Làng Vòng · Hoàng Thành Thăng Long',
  },
  {
    id: 5,
    question: 'Lễ Thượng cờ và Hạ cờ hàng ngày tại Hà Nội diễn ra trang nghiêm ở địa điểm nào?',
    options: ['Vườn hoa Lý Thái Tổ', 'Quảng trường Ba Đình', 'Cầu Long Biên', 'Hồ Tây'],
    correctIndex: 1,
    explanation:
      'Lễ Thượng cờ (6h00/6h30) và Hạ cờ (21h00) diễn ra mỗi ngày tại Quảng trường Ba Đình, trước Lăng Chủ tịch Hồ Chí Minh.',
    relatedLandmark: 'Lăng Bác & Quảng trường Ba Đình',
  },
];
