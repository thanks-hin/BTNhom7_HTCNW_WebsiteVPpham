/* ==========================================================================
   posts.data.js  |  Dữ liệu bài viết Blog (chỉ chứa dữ liệu, KHÔNG viết logic)
   Người phụ trách: Ngà.  Trang dùng: blog.html (nạp file này trước js/pages/blog.js).

   Mỗi bài: { id, slug, title, image, summary, content, topic, date }
     id      : mã bài, dạng "BL001"
     slug    : tên không dấu, duy nhất, dùng trên địa chỉ
     image   : ảnh bìa, rộng khoảng 800px, đặt trong assets/images/blog/
     summary : tóm tắt 1 đến 2 câu, hiện ở thẻ bài viết
     content : nội dung đầy đủ, các đoạn cách nhau bằng MỘT DÒNG TRỐNG ("\n\n")
     topic   : một trong 3 chủ đề: "Góc học tập", "Mẹo văn phòng", "Sáng tạo"
     date    : ngày đăng dạng "YYYY-MM-DD" (bài mới nhất được dùng làm bài nổi bật)
   ========================================================================== */
window.SV_DATA = window.SV_DATA || {};
window.SV_DATA.posts = [
  {
    id: "BL001",
    slug: "5-cach-sap-xep-ban-hoc-de-co-them-cam-hung",
    title: "5 cách sắp xếp bàn học để có thêm cảm hứng",
    image: "assets/images/blog/ban-hoc.jpg",
    summary: "Một chiếc bàn gọn gàng giúp bạn vào việc nhanh hơn. Thử 5 thay đổi nhỏ này, không cần mua nhiều đồ.",
    content: [
      "Bàn học là nơi bạn ngồi nhiều giờ mỗi ngày, nên chỉ cần chỉnh vài chi tiết là cảm giác học tập đã khác hẳn. Dưới đây là 5 cách đơn giản, làm được ngay hôm nay.",
      "1. Dọn mặt bàn về trạng thái trống. Cất hết mọi thứ xuống, chỉ đặt lại những món bạn dùng hằng ngày như vở, bút và đèn.",
      "2. Gom bút vào một hộp. Một hộp bút vừa tầm tay giúp bạn không phải lục tìm mỗi lần cần viết.",
      "3. Dành riêng một góc cho sổ kế hoạch. Mở ra mỗi sáng và ghi ba việc quan trọng nhất trong ngày.",
      "4. Đặt đèn ở phía đối diện với tay viết để bóng tay không che mất chữ.",
      "5. Thêm một món nhỏ bạn thích, như chậu cây mini hay một tấm ảnh, để bàn học có nét riêng của bạn.",
      "Bạn không cần làm cả năm cách cùng lúc. Hãy chọn một cách, thử trong một tuần rồi thêm cách tiếp theo."
    ].join("\n\n"),
    topic: "Góc học tập",
    date: "2026-10-14"
  },
  {
    id: "BL002",
    slug: "chon-so-tay-theo-nhu-cau",
    title: "Chọn sổ tay theo nhu cầu",
    image: "assets/images/blog/so-tay.jpg",
    summary: "Sổ kẻ ngang, ô vuông hay giấy trơn? Chọn đúng loại sổ giúp việc ghi chép dễ chịu hơn nhiều.",
    content: [
      "Đứng trước cả hàng sổ tay, nhiều bạn chọn theo bìa đẹp rồi mới nhận ra giấy không hợp với cách mình ghi chép. Hãy bắt đầu từ việc bạn định dùng sổ để làm gì.",
      "Nếu bạn ghi bài trên lớp, sổ kẻ ngang là lựa chọn quen thuộc: chữ thẳng hàng và dễ đọc lại. Chọn khổ A5 nếu muốn mang theo gọn, khổ lớn hơn nếu cần nhiều chỗ cho sơ đồ.",
      "Nếu bạn hay vẽ biểu đồ, bảng biểu hoặc ghi chú dạng sơ đồ, sổ ô vuông giúp kẻ đường thẳng và chia cột dễ hơn. Sổ chấm bi hợp với người thích bố cục tự do, vừa có điểm tựa như ô vuông vừa không rối mắt.",
      "Giấy trơn dành cho những trang phác thảo hoặc viết tay tự do.",
      "Cuối cùng, hãy thử viết một đoạn bằng loại bút bạn hay dùng. Nếu mực dễ lem sang mặt sau, bạn nên chọn giấy dày hơn hoặc đổi loại bút."
    ].join("\n\n"),
    topic: "Góc học tập",
    date: "2026-10-10"
  },
  {
    id: "BL003",
    slug: "but-viet-cho-nguoi-moi",
    title: "Bút viết cho người mới",
    image: "assets/images/blog/but-viet.jpg",
    summary: "Bút bi, bút gel hay bút máy? Cách phân biệt nhanh để chọn cây bút hợp với tay viết của bạn.",
    content: [
      "Bút viết có nhiều loại, và mỗi loại cho cảm giác viết khác nhau. Nếu bạn mới bắt đầu, đây là cách phân biệt nhanh.",
      "Bút bi dùng mực dầu, ít lem, bền và giá dễ chịu, phù hợp để ghi chép hằng ngày và điền giấy tờ.",
      "Bút gel cho nét mượt và đậm màu hơn, viết nhẹ tay nên đỡ mỏi khi viết lâu. Mực gel cần một chút thời gian để khô, bạn nên để ý điều này nếu viết bằng tay trái.",
      "Bút máy cho nét thanh đậm rất đẹp nhưng cần giấy tốt và chăm sóc cẩn thận hơn.",
      "Khi chọn, hãy chú ý cỡ ngòi. Ngòi 0.5 mm cho nét mảnh, hợp với chữ nhỏ và ghi chép nhiều. Ngòi 0.7 mm trở lên cho nét đậm, hợp với người viết chữ to.",
      "Lời khuyên cho người mới: mua một cây bút gel và một cây bút bi, dùng trong một tuần rồi xem mình thích cây nào hơn."
    ].join("\n\n"),
    topic: "Mẹo văn phòng",
    date: "2026-10-06"
  },
  {
    id: "BL004",
    slug: "y-tuong-ghi-chep-moi-ngay",
    title: "Ý tưởng ghi chép mỗi ngày",
    image: "assets/images/blog/ghi-chep.jpg",
    summary: "Năm cách ghi chép ngắn gọn để biến cuốn sổ của bạn thành một thói quen mỗi ngày.",
    content: [
      "Ghi chép không cần dài hay đẹp, chỉ cần đều đặn. Dưới đây là vài ý tưởng nhỏ để bạn bắt đầu.",
      "Ba điều biết ơn. Mỗi tối viết ba điều tốt đã xảy ra trong ngày, dù chỉ là một ly cà phê ngon.",
      "Danh sách việc cần làm. Viết vào buổi sáng hoặc tối hôm trước, tối đa năm việc để không bị quá tải.",
      "Một câu về hôm nay. Mỗi ngày chỉ cần một câu, sau một tháng bạn có sẵn ba mươi câu để đọc lại.",
      "Trang sách và phim. Ghi tên cuốn sách hoặc bộ phim bạn vừa xem kèm một cảm nhận ngắn.",
      "Vẽ nguệch ngoạc. Cho phép mình vẽ bừa vài nét khi không biết viết gì.",
      "Mẹo nhỏ: đặt cuốn sổ và cây bút cạnh gối hoặc cạnh bàn làm việc để bạn nhớ cầm lên mỗi ngày."
    ].join("\n\n"),
    topic: "Sáng tạo",
    date: "2026-10-02"
  },
  {
    id: "BL005",
    slug: "goi-qua-voi-giay-tai-che",
    title: "Gói quà với giấy tái chế",
    image: "assets/images/blog/goi-qua.jpg",
    summary: "Tận dụng giấy kraft, giấy báo và dây gai để gói quà đẹp mà vẫn thân thiện với môi trường.",
    content: [
      "Một món quà được gói tay cẩn thận luôn khiến người nhận vui hơn, và bạn không cần mua giấy gói đắt tiền. Giấy tái chế cho cảm giác mộc mạc rất riêng.",
      "Giấy kraft nâu là lựa chọn dễ nhất. Màu trung tính hợp với mọi món quà, và bạn có thể trang trí bằng bút màu, tem dán hoặc nét vẽ tay.",
      "Trang báo cũ, trang lịch cũ hay bản đồ cũ cũng thành giấy gói đẹp, nhất là với những món quà nhỏ.",
      "Thay nơ nhựa bằng dây gai hoặc sợi len. Buộc thêm một cành lá khô hoặc một tấm thiệp nhỏ viết tay là đủ nổi bật.",
      "Cách gói gọn: đặt hộp lên giữa tờ giấy, gấp hai mép dọc chồng lên nhau rồi dán băng keo, sau đó gấp hai đầu như gói vỏ hộp và cố định lại.",
      "Cuối cùng, hãy viết vài dòng vào tấm thiệp. Lời chúc chân thành mới là phần đáng nhớ nhất."
    ].join("\n\n"),
    topic: "Sáng tạo",
    date: "2026-09-28"
  },
  {
    id: "BL006",
    slug: "giu-tai-lieu-gon-gang-voi-kep-va-bia-cong",
    title: "Giữ tài liệu gọn gàng với kẹp và bìa còng",
    image: "assets/images/blog/tai-lieu.jpg",
    summary: "Ba bước đơn giản với kẹp, bìa còng và nhãn dán để tìm tài liệu chỉ trong vài giây.",
    content: [
      "Tài liệu chất đống khiến bạn mất thời gian tìm kiếm mỗi khi cần. Chỉ với vài dụng cụ cơ bản, bạn có thể sắp xếp lại thật gọn gàng.",
      "Bước 1: phân loại. Chia giấy tờ thành nhóm theo chủ đề hoặc theo dự án, và bỏ đi những tờ không còn cần thiết.",
      "Bước 2: chọn nơi đựng. Tài liệu hay xem thì dùng bìa còng hoặc bìa lá, tài liệu ít xem thì cất vào hộp. Kẹp tài liệu giúp giữ các tờ rời không bị lẫn.",
      "Bước 3: dán nhãn. Ghi tên nhóm lên gáy bìa hoặc mặt trước, dùng một kiểu chữ thống nhất để dễ nhìn.",
      "Hãy dành mười phút vào cuối tuần để cất mọi thứ lại đúng chỗ. Thói quen nhỏ này giúp bàn làm việc không bị lộn xộn trở lại."
    ].join("\n\n"),
    topic: "Mẹo văn phòng",
    date: "2026-09-24"
  },
  {
    id: "BL007",
    slug: "ghi-chu-mau-voi-but-highlight",
    title: "Ghi chú màu với bút highlight",
    image: "assets/images/blog/ghi-chu-mau.jpg",
    summary: "Dùng bút dạ quang sao cho dễ nhớ mà không biến trang vở thành một mảng màu.",
    content: [
      "Bút highlight rất hữu ích, nhưng tô quá nhiều thì trang vở thành một mảng màu và bạn không còn biết đâu là ý chính. Vài nguyên tắc nhỏ sẽ giúp bạn dùng hiệu quả hơn.",
      "Đọc hết đoạn trước khi tô. Khi đã hiểu cả ý, bạn mới biết phần nào thật sự quan trọng.",
      "Chỉ tô từ khóa, không tô cả câu. Nếu một trang có quá nhiều chỗ được tô, hãy thử giảm bớt đi một nửa.",
      "Gán mỗi màu một nhiệm vụ. Ví dụ vàng cho định nghĩa, xanh lá cho ví dụ, hồng cho phần cần xem lại. Dùng cố định thì chỉ cần nhìn màu là biết loại thông tin.",
      "Đừng chỉ tô mà không viết. Sau khi tô, hãy tự viết lại ý chính bằng lời của mình ở lề trang.",
      "Ba hoặc bốn màu là đủ, nhiều hơn dễ làm bạn rối."
    ].join("\n\n"),
    topic: "Góc học tập",
    date: "2026-09-20"
  },
  {
    id: "BL008",
    slug: "bat-dau-bullet-journal-voi-ba-mon-dung-cu",
    title: "Bắt đầu bullet journal với ba món dụng cụ",
    image: "assets/images/blog/bullet-journal.jpg",
    summary: "Chỉ cần một cuốn sổ, một cây bút và một cây thước là bạn đã có thể bắt đầu bullet journal.",
    content: [
      "Bullet journal là cách dùng một cuốn sổ trơn để vừa lên kế hoạch, vừa ghi chú và theo dõi thói quen. Nghe có vẻ cầu kỳ, nhưng bạn chỉ cần ba món để bắt đầu.",
      "Một cuốn sổ. Sổ chấm bi hoặc ô vuông khổ A5 giúp bạn dễ chia cột và kẻ bảng. Chọn giấy đủ dày để mực không thấm sang trang sau.",
      "Một cây bút. Bút gel hoặc bút kim đầu mảnh cho nét gọn. Bạn có thể thêm một cây highlight để nhấn mạnh việc quan trọng.",
      "Một cây thước. Thước 15 hoặc 20 cm giúp kẻ đường thẳng nhanh và đều.",
      "Cách làm cơ bản: dành vài trang đầu làm mục lục, rồi mỗi tháng một trang lịch, mỗi ngày vài dòng việc cần làm. Đánh dấu chấm cho việc chưa làm, dấu nhân cho việc đã xong.",
      "Đừng lo sổ phải thật đẹp. Quan trọng là bạn dùng nó đều đặn."
    ].join("\n\n"),
    topic: "Sáng tạo",
    date: "2026-09-16"
  }
];
