// 나트랑 여행 일정
// 곳: [구글 지도 검색 이름(''이면 좌표로 찾기), 기사에게 보여줄 이름과 주소, 경도, 위도]
const P={
air:['Cam Ranh International Airport International Terminal','Ga Quốc tế, Sân bay Cam Ranh',109.21669,12.01049],
icn:['인천국제공항 제1여객터미널','',126.45109,37.449],
start:['','',126.77036,37.67526],
dep:['인천국제공항 3층 출국장(T1)','',126.45198,37.44904],
park:['인천국제공항 제1여객터미널 장기주차장','',126.45643,37.44632],
sh:['','',126.45361,37.44912],
siesta:['Seaesta Nha Trang Hotel','Seaesta Nha Trang Hotel, 116A Hồng Bàng',109.191197,12.239009],
mist:['The Mist Boutique Hotel Dalat','The Mist Boutique Hotel, 59 Đặng Thái Thân',108.44854,11.92907],
amiana:['Amiana Resort Cam Ranh','Amiana Resort Cam Ranh, Bãi Dài',109.19262,12.105397],
chaomao:['Nhà hàng Chào Mào Nha Trang','Nhà hàng Chào Mào, 166 Mê Linh',109.1899046,12.2379578],
dam:['Chợ Đầm Nha Trang','Chợ Đầm',109.1918164,12.2549514],
phan:['Bánh Mì Phan Nha Trang','Bánh Mì Phan, 164 Bạch Đằng',109.1929638,12.2398409],
cccp:['CCCP Coffee 22 Tô Hiến Thành Nha Trang','CCCP Coffee, 22 Tô Hiến Thành',109.1921561,12.2400149],
thao:['Thảo Spa Nha Trang','Thảo Spa, Nguyễn Thiện Thuật',109.1932144,12.2412367],
cheng:['Cheng An Dimsum Nha Trang','Cheng An Dimsum, 132 Bạch Đằng',109.1914884,12.2402462],
croc:['나트랑 악어집&멀티샵','',109.1913723,12.239715],
khoai:['Khoai lang lắc Chúc Chíp Nha Trang','Khoai lang lắc Chúc Chíp, 58 Võ Trứ',109.1895122,12.2429876],
pho:['Phở Hạnh Phúc Nha Trang','Phở Hạnh Phúc, 19 Ngô Gia Tự',109.191114,12.2441179],
cable:['Vinpearl Cable Car Station Nha Trang','Ga cáp treo Vinpearl, Trần Phú',109.21734,12.20288],
vin:['VinWonders Nha Trang','VinWonders Nha Trang',109.24087,12.21704],
greek:['Greek Souvlaki Nha Trang','Greek Souvlaki, 115 Nguyễn Thiện Thuật',109.1938344,12.2377955],
ponagar:['Tháp Bà Ponagar Nha Trang','Tháp Bà Ponagar',109.19518,12.26539],
baka:['Baka Hòn Chồng coffee Nha Trang','Baka Hòn Chồng Coffee, Danh thắng Hòn Chồng',109.2057999,12.2720778],
tam:['Tam Spa Nha Trang 2','Tam Spa Nha Trang 2',109.1862717,12.2406225],
oc:['Ốc Phủi Nha Trang','Ốc Phủi, 27 Mê Linh',109.1877126,12.2400488],
fruit:['65번 과일가게 Võ Trứ Nha Trang','65 Võ Trứ',109.1912493,12.2417255],
antoi:['An Toi Nha Trang restaurant','',109.19164,12.2416163],
oppane:['Oppane Đà Lạt','Oppane, Bùi Thị Xuân',108.439354,11.9447527],
night:['Chợ đêm Đà Lạt','Chợ đêm Đà Lạt, Nguyễn Thị Minh Khai',108.437294,11.9414015],
datanla:['Thác Datanla Đà Lạt','Khu du lịch Thác Datanla, Đèo Prenn',108.4496994,11.9034328],
alpine:['Datanla New Alpine Coaster','Datanla New Alpine Coaster',108.4475479,11.9029655],
clay:['Đường Hầm Đất Sét Đà Lạt','Khu du lịch Đường Hầm Điêu Khắc (Đất Sét), Hồ Tuyền Lâm',108.4115677,11.8825054],
now1:['NOW Bistro & Coffee Đà Lạt','NOW Bistro & Coffee, 18 Huỳnh Thúc Kháng',108.4298389,11.9356085],
crazy:['Crazy House Đà Lạt','Crazy House (Hằng Nga Villa), 3 Huỳnh Thúc Kháng',108.4306335,11.9348326],
now2:['Now Home Now Restaurant Lý Tự Trọng Đà Lạt','Now Restaurant, 100/5 Lý Tự Trọng',108.4391785,11.9445095],
station:['Ga Đà Lạt Dalat Railway Station','Ga Đà Lạt, 1 Quang Trung',108.4544678,11.941617],
linh:['Chùa Linh Phước Đà Lạt','Chùa Linh Phước, 120 Tự Phước',108.4994125,11.9444723],
nem:['넴느엉 푸엉 Đà Lạt','Nem nướng, Nguyễn Trãi',108.452974,11.9420798],
go:['GO! Đà Lạt','GO! Đà Lạt, Quảng trường Lâm Viên',108.4446013,11.9381817],
lan:['Lanspa Massage Đà Lạt','Lanspa, 127 Phan Bội Châu',108.4393768,11.943922],
dune:['Đồi cát Nam Cương Ninh Thuận','Đồi cát Nam Cương, Tuấn Tú, An Hải',108.9971041,11.5087904],
tom:['Quán Tôm Khổng Lồ King Tiger Shrimp','',109.0138072,11.565013],
beach:['Bãi Dài Cam Ranh beach','Bãi Dài, Cam Lâm',109.1945572,12.1049118],
tracy:['Tracy Spa Cam Ranh','Tracy Spa, Cam Lâm',109.1594802,12.0571151],
banhxeo:['할머니반쎄오 Cam Lâm','할머니반쎄오, 36 Nguyễn Khuyến, Cam Lâm',109.1580589,12.056814],
lotte:['Lotte Mart Gold Coast Nha Trang','Lotte Mart, Gold Coast, 1 Trần Hưng Đạo',109.1948614,12.2481451],
haidi:['Haidilao Nha Trang Center','Haidilao, Nha Trang Center, 20 Trần Phú',109.195995,12.2480883],
star:['Starbucks Nha Trang Center','Starbucks, Nha Trang Center, 20 Trần Phú',109.1960844,12.2476886],
ocean:['Viện Hải dương học Nha Trang Oceanographic Museum','Viện Hải dương học, 1 Cầu Đá',109.21478,12.20725],};
// 구글 지도 장소 ID. 이름이 비슷한 다른 지점이 아니라 바로 그 곳이 열리게 한다
const ID={air:'ChIJq1j6eACNcDERAH8J7YWR0As',icn:'ChIJh4x4cb2CezURo2WUqBhNTWw',siesta:'ChIJjybAEb9ncDERuLvDfrQL2Cw',mist:'ChIJWYnhFgATcTERE5vdi0JcY8A',amiana:'ChIJH_NiCRqLcDERAi21JkBYOOk',chaomao:'ChIJxxiioGtncDERslE2Oczw5uw',dam:'ChIJjz9TQYZncDERdYcVnKtZn-c',phan:'ChIJUS2RKKdncDERX-2xeRMHUZ8',cccp:'ChIJx5EjOw5ncDERCXpVpE-lRSI',thao:'ChIJNz_sPgBncDERosqFiMJVSA4',cheng:'ChIJz9YkajtncDERLyGMGZXvox0',croc:'ChIJ_TS9GFBncDERLGttdPhdzjM',khoai:'ChIJCe24TflncDER4Ki8nCW0OOA',pho:'ChIJUX-XtvVncDERXAWETpiZaXc',cable:'ChIJswMWIrNncDERZHIHrj50JNs',vin:'ChIJUXQmxMdncDERI-V3_g5la4I',greek:'ChIJ8zgM1pddcDER93n4u2PSQYk',ponagar:'ChIJUfK4YYxncDERfB2v8ZdvXxE',baka:'ChIJdRJ6COxncDERX63UbbXDBVY',tam:'ChIJo2syGKNdcDERV1XIaeuIeuY',oc:'ChIJP03SNQBdcDERTCESRYQ3RV0',fruit:'ChIJYeMQNgBncDERv2ogM_RTWdo',antoi:'ChIJh4Bjsw1ncDER3mheVtJlHtA',oppane:'ChIJc90Ab-MTcTER3png3a51y3Q',night:'ChIJw-dBTv8TcTERPCSnIa35zyE',datanla:'ChIJQTO5pKEUcTERZcAVKbeOzvg',alpine:'ChIJGfKs98sVcTERzrIK0qsPCrE',clay:'ChIJv2dGwzhrcTERWbixSfB_mD0',now1:'ChIJgQm2DZITcTERG_Wjc2z1bi4',crazy:'ChIJpTjuGjMTcTERhjx317psdj8',now2:'ChIJbW1Op6cTcTER1i-ZlxZ1TTs',station:'ChIJjQ3XIBkTcTER3YL5ffLfru4',linh:'ChIJ24TIxRsTcTERG9_-OgIyiSA',nem:'ChIJcSDYvC0TcTERpWEGjcxU90o',go:'ChIJk3UczCQTcTERcJfKPiLN-fU',lan:'ChIJL2qLq5ATcTEReFO7TAsW17g',dune:'ChIJB7lErgfOcDERalvOQ5LnDSo',tom:'ChIJDSIRd5vPcDERocryxKNvHkM',beach:'ChIJnwSzxLaKcDER1MG6i2F8-dE',tracy:'ChIJkYxzFTr1cDERMwo34EgTjKM',banhxeo:'ChIJZ8OtZg_1cDERQ-qbZsPFwus',lotte:'ChIJG4gauzFncDERZWbWVLZUXa4',haidi:'ChIJGZ13avRncDERzSdWGav9sd0',star:'ChIJr11ybVVncDERkLTiL9LxxCY',ocean:'ChIJ____YjZncDERGNP0e4TWvWw'};
const LODGE=['siesta','mist','amiana'];
const FAR={dune:14,beach:15,vin:15.2,cable:14.4,air:15};
const AREA={nhatrang:[109.165,12.195,109.262,12.29],dalat:[108.402,11.874,108.512,11.962],phanrang:[108.965,11.495,109.03,11.585],baidai:[109.145,12.04,109.215,12.135],airport:[109.195,11.985,109.235,12.025],incheon:[126.425,37.43,126.475,37.465],goyang:[126.755,37.66,126.785,37.69]};
const s=(h,t,d,k,x)=>({h,t,d,k,...x}),g=(c,w)=>({g:1,c,w});
const SI='씨에스타 나트랑 호텔',MI='더 미스트 부티크 호텔',AM='아미아나 리조트';
const m='#d6127e',b='#1769d2',o='#c75c00',p='#6b3fc0',e='#00796b',y='#8a5a00',r='#c62828',z='#8a979d';
const DAYS=[
{d:3,w:'일',t:'인천에서 나트랑으로',go:'한국 시각이에요',view:[['공항',[2,3,4,5]]],rows:[
 s('오후 5:00','출발','강선로 142에서. 그 전에 짐 마무리. 여권, 숙소 확인증 챙기기','start',{memo:['입고 가기: 반팔 위에 긴팔 티, 지퍼 겉옷, 긴바지, 양말, 운동화. 달랏에서 다시 입어요','슬리퍼는 가방에, 보조배터리는 기내 가방에','운전자는 압축 패딩조끼와 핫팩도 챙기기']}),g(z,'차로 1시간쯤'),
 s('오후 6:00쯤','인천공항 1터미널 3층 출발층','가족과 짐 먼저 내리기','dep',{m:'3층 출발층'}),g(z,'운전자만 주차하러'),
 s('오후 6:10쯤','장기주차장','운전자만 차를 대고 셔틀버스 타기. 동쪽과 서쪽, 예약주차장 P5가 따로 있어서 실제로 대는 곳은 다를 수 있어요<b class="meal">주차 구역 번호를 사진으로 찍어두기</b>','park',{memo:['패딩은 차에 두고, 압축 패딩조끼에 바람막이 입기','밖에서 셔틀 기다릴 때 핫팩 쓰기'],no:'장기주차장 예약했는지, 했으면 어느 구역인지(동쪽·서쪽·예약주차장 P5) 확인하기'}),g(z,'셔틀버스로. 8~16분마다 와요'),
 s('오후 6:40쯤','셔틀버스 내리는 곳','1터미널 1층 3번 출입구 길 건너. 13번 출입구 쪽에도 서요. 내려서 3층으로 올라가기','sh',{m:'셔틀버스'}),g(z,'걸어서 3층 출발층으로'),
 s('오후 6:45쯤','인천공항 1터미널','만나서 같이 체크인. 사전입국신고 QR, 여권 꺼내두기','icn',{m:'체크인'}),g(m,'비행기 타고 5시간 20분'),
 s('오후 9:50','제주항공 7C2303 출발','다음 날 새벽 1시 10분(현지 시각)에 도착. 기내에서 재우기')]},
{d:4,w:'월',t:'나트랑 시내',go:'오늘부터 현지 시각, 한국보다 2시간 느려요',view:[['숙소 근처',[2,3,5,6,7,8,9,10,11]]],rain:'밖은 줄이고 숙소에서 쉬기',rows:[
 s('오전 1:10','깜라인공항','국제선 도착','air',{memo:['아이는 차 앞자리에 앉으면 안 돼요. 뒷자리에 타기'],no:'호텔까지 가는 차를 예약했는지 확인하기'}),g(m,'차로 50분쯤'),
 s('새벽',SI,'','siesta',{no:'1월 3일 밤부터 예약됐는지 확인하기. 야놀자에는 4일 오후 2시 30분으로 적혀 있어서, 새벽에 방에 못 들어갈 수도 있으니 꼭 보기'}),g(b),
 s('오전 11:00','짜오마오','점심, 베트남 음식','chaomao',{memo:['짜오마오, 반미, 딤섬까지 세 끼 먹는 날이니 끼니마다 조금씩 시켜 나눠 먹기','준비물: 현금(동), 물티슈','음식이 늦게 나올 수 있으니 볶음밥부터 시키기','양이 많으니 처음에는 2~3개만','반쎄오는 11일 저녁에도 먹어요. 다른 메뉴 위주로 먹을지 정하기'],no:'첫 끼 전에 환전을 어디서 할지 확인하기'}),g(o),
 s('다음','담 시장','옷 위주로 사기. 보통 새벽 5시~저녁 6시 30분','dam',{memo:['준비물: 1만·2만·5만 동 소액권(대부분 현금만), 물, 물티슈, 휴대용 선풍기, 지퍼 달린 가방, 편한 신발','부르는 값의 절반쯤에서 흥정 시작. 음식값은 안 깎기','통로가 좁고 짐수레가 다녀요. 아이 손 잡기, 소매치기 조심','코끼리 바지는 한 치수 크게. 크록스는 정품이 아니에요','새 옷은 한 번 빨아서 입기']}),g(p),
 s('다음',SI,'숙소에서 쉬기','siesta'),g(e),
 s('다음','반미 판','반미 샌드위치. 오전 7시~저녁 9시 30분','phan',{memo:['카드가 안 되니 현금(동) 준비. GLN QR은 된다고 해요. 하나에 3만 5천~6만 5천 동','추천: 소고기 치즈구이 반미(5만 5천 동), 왕새우 치즈 반미. 한국어 메뉴판 있어요','붐비면 20~40분 기다려요. 진동벨 받고 에어컨 있는 1, 2층에서 기다리기. 많이 붐비면 걸어서 3~5분인 2호점','주문이 빠지거나 바뀌기도 하니 받을 때 영수증과 맞춰보기','SKT 멤버십 5% 할인되는지 주문할 때 물어보기']}),g(y),
 s('다음','씨씨씨피 커피','카페. 오전 6시~밤 11시','cccp',{memo:['음료 4만~6만 동. 카드가 안 될 때가 있으니 현금 준비하고 거스름돈 확인하기','추천: 코코넛 스무디 커피(4만 8천 동쯤). 양이 많아 나눠 마셔도 돼요. 덜 달게는 “레스 슈가”','아이는 커피가 안 든 망고 스무디나 과일 요거트','반미를 포장해 와서 여기서 먹기. 되는지 직원에게 먼저 물어보기','에어컨이 세니 아이 얇은 겉옷 챙기기. 야외석은 담배 연기가 있으니 실내로','자리가 없으면 걸어서 2분쯤인 2호점']}),g(r),
 s('다음','타오 스파','마사지. 매일 오전 10시~다음 날 새벽 1시','thao',{memo:['아이도 같이 받기. 예약은 어른 2명 + 아이 1명, 아이는 약하게','아이와 함께 받은 후기가 있어요. 사장님이 친절하고, 아이는 자기도 했대요','나트랑 마사지 시세(타오 스파 값은 못 찾음): 발 15만~30만 동, 아로마 60분 20만~40만 동, 전신 90분 25만~60만 동','현금과 팁 줄 소액권 준비. 팁은 마음에 들면 2만~5만 동','갈아입기 편한 옷. 귀중품은 몸에 지니거나 맡길 곳 확인하기','받기 직전에는 많이 먹지 않기','저녁 7~10시에 가려면 2~3일 전에 예약하기'],no:'셋으로 예약했는지, 몇 시인지, 무슨 코스인지 확인하기'}),g(m),
 s('다음','청안 딤섬','딤섬. 오전 6시~밤 10시, 쉬는 시간 없음','cheng',{memo:['132 Bạch Đằng으로 가기. 35/1 Nguyễn Thiện Thuật 지점은 오후 2~5시에 쉬어요','인기: 샤오롱바오, 슈마이, 커스터드 번, 오리구이, 볶음면','아이는 샤오롱바오(식혀서), 슈마이, 커스터드 번, 볶음밥. 매운 완탕이 있으니 안 매운지 물어보기','양이 작다고 하니 여러 개 시켜 나눠 먹기. 음식이 늦게 나올 수 있어요','한 사람에 4만 5천~35만 동. 카드가 되는지는 글마다 달라서 현금 준비','아이 의자 있어요']}),g(b),
 s('다음','악어집','크록스, 라코스테 같은 신발과 옷 가게(후기 사진 기준). 매일 오전 10시~밤 9시','croc',{memo:['옷 쇼핑 중심. 품질이 좋고 저렴하다는 후기가 많아요','담 시장 가격과 비교해 보고 사기','저녁이 늦어지면 바로 옆이니 딤섬 먹기 전에 먼저 들르기']}),g(o),
 s('마지막',SI,'숙소에서 자기','siesta')]},
{d:5,w:'화',t:'빈원더스',go:'섬에 있는 놀이공원에 가는 날',view:[['시내',[1,2,3]],['빈원더스',[4,5]]],rain:'빈원더스는 아쿠아리움부터, 실내 위주로. 케이블카가 서면 배로 가요',rows:[
 s('출발',SI,'','siesta'),g(m),
 s('다음','코아이 랑 락 축 칩','고구마튀김 간식. 매일 오후 2시 30분~밤 9시','khoai',{memo:['작은 것 1만 2천, 중간 1만 7천, 큰 것 2만 동. 작은 것은 양이 적대요','맛: 무양념, 치즈, 건조 살구, 치즈+살구. 아이는 치즈','갓 튀겨 속이 아주 뜨거우니 식혀서 먹기. 포장보다 바로 먹는 게 좋아요','준비물: 현금(동), 물티슈','오후 2시 30분에 문을 여니 그때 맞춰 가고, 쌀국수와 케이블카로 이어가기']}),g(b),
 s('다음','포 한 푹','쌀국수. 오전 6시~밤 9시','pho',{memo:['저녁 6시쯤 가장 붐비니 그 전에 먹기. 에어컨 없이 선풍기만 있어 더워요','추천: 돌솥 쌀국수(7만 5천 동). 고기와 면을 뜨거운 국물에 익혀 먹어요. 고기는 오래 두면 질겨지니 조금씩 넣기','돌솥이 아주 뜨거우니 아이 손이 안 닿게 두고, 덜어서 식혀 주기','준비물: 현금(카드가 되는지 못 찾음), 물티슈, 휴대용 선풍기']}),g(o),
 s('다음','빈원더스 케이블카 타는 곳','여기서 섬으로 건너가요. 오전 8시 30분~밤 10시','cable',{m:'케이블카',memo:['왕복 탑승은 빈원더스 입장권에 들어 있어요','입장권 QR이나 바우처는 휴대폰에 저장하고 캡처도 해두기','타기 전에 화장실 가기, 얇은 겉옷 챙기기','바람이 세면 멈출 수 있어요. 그때는 배로 가요'],no:'종일권인지 오후 4시 이후 입장권인지, 미리 샀는지 확인하기'}),g(p,'케이블카로'),
 s('다음','빈원더스','저녁 8시까지, 아쿠아리움은 저녁 7시까지','vin',{memo:['종일권: 키 140cm 이상 115만 동, 100~140cm 90만 동. 오후 4시 이후: 83만 동, 61만 동. 케이블카 왕복 포함','오후 4시에 들어가면: 유모차 → 아쿠아리움 → 저녁 → 타타 쇼(저녁 7시 30분~8시 10분) → 케이블카. 공연 시간은 그날 확인하기','유모차는 입구 근처에서 빌려요. 수가 적으니 들어가자마자. 하루 3천 원~20만 동, 보증금은 현금 50만~100만 동으로 글마다 달라요','바깥 음식과 음료는 못 가져가요. 아이 음식은 괜찮아요','짜릿한 물놀이 기구는 키 130cm가 넘어야 탈 수 있어요','준비물: 보증금 낼 현금, 얇은 겉옷, 안 미끄러운 신발, 모자, 물티슈. 종일권이면 수영복과 여벌 옷']}),g(p,'케이블카로'),
 s('다음','빈원더스 케이블카 타는 곳','섬에서 나오기. 밤 10시까지','cable',{m:'케이블카',memo:['타타 쇼가 저녁 8시 10분에 끝나면 돌아오는 줄이 길 수 있어요']}),g(e),
 s('마지막',SI,'숙소에서 자기','siesta')]},
{d:6,w:'수',t:'포나가르 참탑과 혼총',go:'나트랑 북쪽에 갔다가 시내로',view:[['시내',[1,2,5,6,7,8,9]],['북쪽',[3,4]]],rain:'해양박물관에서 물고기 보기. 아침 6시~저녁 6시, 어른 4만 동',rainK:'ocean',rows:[
 s('출발',SI,'','siesta'),g(m),
 s('다음','그릭 수블라키','그리스 음식. 매일 오전 9시 30분~밤 11시','greek',{memo:['추천: 기로스(피타 빵에 고기와 채소를 싼 것), 기로스 접시, 그릭 샐러드. 고기는 닭, 돼지, 양','아이는 닭고기. 소스가 많다고 하니 따로 달라고 하기','카드가 안 된다는 후기가 있으니 현금(동) 준비','다음이 참탑이라 어깨와 무릎을 가리는 옷이면 편해요. 없으면 참탑 입구에서 가운 빌리기']}),g(b),
 s('다음','포나가르 참탑','8~13세기 참파 왕국의 벽돌 탑 4개. 여신을 모시고 지금도 기도하는 곳. 매일 오전 6시~저녁 6시','ponagar',{memo:['늦어도 오후 5시 전에 도착하기. 보는 데 45~90분','어른 3만 동쯤. 소액 현금 준비','바깥은 옷이 자유, 탑 안에 들어갈 때만 어깨와 무릎 가리기. 가리는 옷이면 편하고, 없으면 입구에서 가운 빌리기(무료나 소액)','탑 안에서는 신발과 모자 벗기, 플래시 금지','계단이 가파르고 난간이 거의 없어요. 아이 손 잡기, 비 온 뒤에는 미끄러우니 조심','그늘이 적으니 물, 모자, 선크림 챙기기. 사진은 흰색, 노란색, 하늘색 옷이 잘 나와요','향이나 기부, 점을 권하면 정중히 거절하기']}),g(o),
 s('다음','커피 바카 혼총','바다 보이는 카페. 혼총 곶 바로 옆. 매일 오전 6시~밤 10시','baka',{memo:['혼총 바위 관광지 안에 있어요. 바위 구경까지 1시간 30분쯤','커피보다 스무디나 과일 주스가 낫다는 후기가 있어요. 음료 나오는 데 10분쯤, 간식은 없대요','바다 바로 앞자리는 금방 차요','카드가 안 될 수 있으니 현금(동) 준비','바닷바람이 부니 얇은 바람막이, 낮에는 모자와 선크림','바위가 미끄러울 수 있으니 아이 손 잡기']}),g(p),
 s('다음','탐 스파 2호점','마사지','tam',{memo:['아이도 같이 받기. 예약은 어른 2명 + 아이 1명, 아이는 약하게']}),g(e),
 s('다음','옥 푸이','조개와 해산물','oc'),g(y),
 s('다음','65번 과일 가게','과일 사기','fruit'),g(r),
 s('다음','씨씨씨피 커피','카페. 오전 6시~밤 11시','cccp',{memo:['현금 준비, 덜 달게는 “레스 슈가”','아이는 커피가 안 든 망고 스무디나 과일 요거트','실내로 앉고 아이 얇은 겉옷 챙기기']}),g(m),
 s('마지막',SI,'<b class="meal">내일 달랏 가는 고갯길이 열렸는지 숙소나 기사에게 묻기</b>','siesta')]},
{d:7,w:'목',t:'나트랑에서 달랏으로',go:'차로 3시간 반~5시간, 135km',view:[['나트랑',[1,2]],['달랏',[3,4,5,6]]],rain:'비가 많이 오면 고개를 넘지 않기. 판랑 쪽으로 돌아가면 시간이 두 배쯤 걸려서 아침 7시에 출발해요. 둘 다 위험하면 나트랑에서 하루 더 자기',rows:[
 s('오전 9:00',SI,'짐 싸서 나가기','siesta'),g(m),
 s('다음','안토이','베트남 음식. 달랏 가기 전에 먹기','antoi'),g(b,'차로 3시간 반~5시간'),
 s('오후 5:00',MI,'달랏 숙소 도착<b class="meal">저녁 6시~새벽 5시는 고갯길 통행금지. 나트랑에서 늦어도 12시에는 출발하기</b>','mist',{no:'달랏 가는 차를 예약했는지 확인하기'}),g(o),
 s('다음','오빠네','저녁','oppane'),g(p),
 s('다음','달랏 야시장','아침저녁은 추우니 겉옷','night'),g(e),
 s('마지막',MI,'숙소에서 자기','mist')]},
{d:8,w:'금',t:'다딴라 폭포와 크레이지하우스',go:'달랏 남쪽에 갔다가 시내로',view:[['남쪽',[2,3,4]],['시내',[5,6,7]]],rain:'썰매가 서면 9일 린푹사와 바꾸기',rows:[
 s('출발',MI,'','mist'),g(m),
 s('오전 10:00','다딴라 폭포','오후 5시까지. 입장 8만 동, 아이 5만 동','datanla',{memo:['운동화와 양말 신기. 바닥이 미끄러울 수 있어요','다음에 타는 썰매에서 슬리퍼는 벗겨질 수 있어요']}),g(b),
 s('다음','알파인코스터','레일 썰매. 3세, 키 90cm부터 어른과 함께','alpine'),g(o),
 s('다음','진흙 조각 공원','점토로 만든 집과 조각이 있는 곳','clay'),g(p),
 s('다음','나우','음식점','now1'),g(e),
 s('다음','크레이지하우스','동화 속 집처럼 생긴 건물','crazy'),g(y),
 s('다음','나우 레스토랑','음식점','now2'),g(r),
 s('마지막',MI,'숙소에서 자기','mist')]},
{d:9,w:'토',t:'달랏역과 린푹사',go:'달랏 시내와 동쪽',view:[['시내',[1,2,4,5,6,7]]],rows:[
 s('출발',MI,'','mist'),g(m),
 s('오전 9:00','달랏역','노란 옛날 기차역','station'),g(b),
 s('오전 10:30','린푹사','도자기 조각으로 꾸민 절, 무료','linh'),g(o),
 s('오전 11:30','넴 느엉 푸엉','점심, 숯불 고기 쌈','nem'),g(p),
 s('다음','고! 달랏점','큰 마트에서 장보기','go'),g(e),
 s('다음','란 스파','마사지','lan',{memo:['아이도 같이 받기. 예약은 어른 2명 + 아이 1명, 아이는 약하게']}),g(y),
 s('다음','오빠네','저녁','oppane'),g(r),
 s('마지막',MI,'숙소에서 자기','mist')]},
{d:10,w:'일',t:'판랑사막 들러 깜란으로',go:'차를 두 번 오래 타는 날, 200km쯤',view:[['판랑',[2,3]]],rain:'모래언덕은 빼고 바로 숙소로',rows:[
 s('오전 8:00',MI,'짐 싸서 출발','mist',{no:'하루 빌리는 차를 예약했는지 확인하기'}),g(m,'차로 2시간 반~3시간 반'),
 s('오전 11:00','판랑사막','남끄엉 모래언덕','dune'),g(b),
 s('오후 1:00','톰콩로','점심','tom'),g(o,'차로 1시간 반~2시간'),
 s('오후 3:00',AM,'깜란 숙소 도착. 점심을 천천히 먹으면 3시 30분이 넘을 수 있어요','amiana')]},
{d:11,w:'월',t:'바이자이 해변과 마사지',go:'멀리 안 가는 날',rain:'파도가 높으면 바다 대신 수영장이나 실내 놀이방',rows:[
 s('출발',AM,'','amiana'),g(m),
 s('다음','바이자이 해변','숙소 앞 바다, 모래놀이','beach'),g(b),
 s('오후 3:30','트레이시 스파','마사지','tracy',{memo:['아이도 같이 받기. 예약은 어른 2명 + 아이 1명, 아이는 약하게']}),g(o),
 s('오후 5:00','할머니 반쎄오','저녁, 반쎄오','banhxeo'),g(p),
 s('마지막',AM,'숙소에서 자기','amiana')]},
{d:12,w:'화',t:'나트랑 시내 나들이',go:'깜란에서 시내까지 차로 50분쯤',view:[['시내',[2,3,5]]],blank:'갈 곳은 정했고 시각은 아직 안 정했어요. 시내에 두 번 다녀오는 순서라, 한 번에 묶으면 차를 덜 타요.',rows:[
 s('출발',AM,'','amiana'),g(m),
 s('다음','롯데마트 골드코스트점','장보기','lotte'),g(b),
 s('다음','하이디라오','훠궈','haidi'),g(o),
 s('다음',AM,'숙소에서 쉬기','amiana'),g(p),
 s('다음','스타벅스 나트랑센터점','카페','star'),g(e),
 s('마지막',AM,'숙소에서 자기','amiana')]},
{d:13,w:'수',t:'짐 싸고 밤에 공항으로',go:'밤 비행기라 낮에 푹 쉬기',blank:'늦은 체크아웃 시각은 아직 안 정했어요.',rows:[
 s('오전',AM,'짐 싸기, 수영장, 쉬기. 병원과 약 영수증 모으기','amiana'),g(z,'가까운 곳으로'),
 s('오후 7:00','저녁 먹기','',null,{no:'저녁 먹을 곳'}),g(m,'10시 30분쯤 공항으로'),
 s('오후 11:00쯤','깜라인공항','국제선으로. 비행기는 14일 새벽 2시 10분','air')]},
{d:14,w:'목',t:'인천 도착',go:'',view:[['공항',[2,3]]],rows:[
 s('오전 2:10','이스타항공 ZE564 출발','깜라인공항, 현지 시각이에요. 13일 밤에 공항에 가 있어야 해요','air'),g(m,'비행기 타고 4시간 40분'),
 s('오전 8:50','인천공항 1터미널 도착','한국 시각이에요. 항공권에서 도착 시각 확인하기(9시 10분일 수도 있어요)','icn',{m:'1터미널'}),g(z,'운전자만 셔틀버스로 차 가지러'),
 s('다음','장기주차장','셔틀버스는 1층 3번이나 13번 출입구 길 건너에서 타요','park',{memo:['3일에 찍어둔 주차 구역 번호 사진 보기']}),g(z,'가족과 짐 태우고 차로 1시간쯤'),
 s('오후','도착해서 쉬기','강선로 142. 낮잠은 짧게, 일찍 자기','start',{m:'도착'})]}
];
// 이어진 두 곳 사이 길 이름. 13일은 저녁 자리를 건너뛰고 숙소에서 공항으로 잇는다.
const KR=k=>P[k][3]>30;
const LINE=D=>{const o=[];let a=null,c=null;for(const x of D.rows){if(x.g){c=x;continue}if(x.k&&P[x.k][2]!=null){if(a&&a!==x.k&&KR(a)===KR(x.k))o.push({key:a+'-'+x.k,c:c.c,g:c});a=x.k}}return o};
if(typeof module!=='undefined')module.exports={P,pairs:[...new Set(DAYS.filter(D=>D.d!==3&&D.d!==14).flatMap(D=>LINE(D).map(l=>l.key)))]};
