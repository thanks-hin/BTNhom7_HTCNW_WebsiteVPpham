/* 
 * Dữ liệu FAQ và nội dung chính sách cho website Văn phòng phẩm SV.
 * Cấu trúc FAQ theo docs/HUONG-DAN-KY-THUAT.md:
 * { id, question, answer, group }
 *
 * Nạp file này trước js/pages/policy.js.
 * Không phụ thuộc module nghiệp vụ hay localStorage.
 */
(function () {
  'use strict';

  window.SV_DATA = window.SV_DATA || {};

  window.SV_DATA.faqs = [
    {
      id: 'faq-order-01',
      question: 'Làm thế nào để đặt hàng trên website?',
      answer: 'Bạn chọn sản phẩm cần mua, thêm vào giỏ hàng, kiểm tra số lượng rồi chuyển đến trang thanh toán. Hãy điền đầy đủ thông tin nhận hàng, chọn phương thức thanh toán và kiểm tra lại tổng tiền trước khi xác nhận đặt hàng. Sau khi hệ thống ghi nhận đơn, mã đơn hàng sẽ được hiển thị nếu thao tác thành công.',
      group: 'Đặt hàng'
    },
    {
      id: 'faq-order-02',
      question: 'Tôi có cần tạo tài khoản để mua hàng không?',
      answer: 'Bạn nên đăng nhập hoặc tạo tài khoản nếu website yêu cầu để lưu thông tin và theo dõi đơn hàng thuận tiện hơn. Nếu trang thanh toán cho phép đặt hàng không cần tài khoản, bạn vẫn phải cung cấp chính xác họ tên, số điện thoại và địa chỉ nhận hàng. Hãy làm theo hướng dẫn đang hiển thị trên website.',
      group: 'Đặt hàng'
    },
    {
      id: 'faq-order-03',
      question: 'Làm sao để biết đơn hàng đã được ghi nhận?',
      answer: 'Sau khi xác nhận đặt hàng, hãy kiểm tra thông báo thành công và mã đơn hàng trên màn hình. Nếu đã đăng nhập và website có mục lịch sử đơn hàng, bạn cũng có thể mở mục đó để kiểm tra. Nếu không thấy thông báo hoặc không chắc đơn đã được tạo, hãy liên hệ bộ phận hỗ trợ và cung cấp thông tin liên hệ cùng thời điểm đặt hàng; tránh bấm đặt hàng liên tục vì có thể tạo nhiều đơn.',
      group: 'Đặt hàng'
    },
    {
      id: 'faq-order-04',
      question: 'Tôi có thể sửa thông tin nhận hàng sau khi đặt không?',
      answer: 'Khả năng sửa địa chỉ phụ thuộc vào trạng thái xử lý của đơn hàng. Nếu phát hiện sai sót, hãy liên hệ bộ phận hỗ trợ càng sớm càng tốt và cung cấp mã đơn hàng. Khi đơn đã được bàn giao cho đơn vị vận chuyển, việc thay đổi địa chỉ có thể không còn thực hiện được hoặc cần xác nhận lại với đơn vị giao hàng.',
      group: 'Đặt hàng'
    },
    {
      id: 'faq-shipping-01',
      question: 'Phí vận chuyển được tính như thế nào?',
      answer: 'Phí vận chuyển được hiển thị tại bước thanh toán nếu hệ thống đã xác định được địa chỉ và phương thức giao hàng. Mức phí có thể phụ thuộc vào khu vực nhận hàng, khối lượng đơn và chương trình ưu đãi đang áp dụng. Vui lòng kiểm tra dòng phí vận chuyển và tổng thanh toán trước khi xác nhận đơn; nếu chưa hiển thị phí, hãy kiểm tra lại thông tin địa chỉ.',
      group: 'Vận chuyển'
    },
    {
      id: 'faq-shipping-02',
      question: 'Bao lâu thì tôi nhận được hàng?',
      answer: 'Thời gian giao hàng phụ thuộc vào địa chỉ nhận, thời điểm xác nhận đơn, tình trạng hàng hóa và lịch hoạt động của đơn vị vận chuyển. Khu vực gần kho thường có thể nhận sớm hơn khu vực xa. Nếu website hiển thị thời gian dự kiến, bạn hãy dùng thông tin đó để tham khảo; thời gian thực tế có thể thay đổi khi phát sinh ngày nghỉ, thời tiết hoặc sự cố vận chuyển.',
      group: 'Vận chuyển'
    },
    {
      id: 'faq-shipping-03',
      question: 'Tôi có thể kiểm tra tình trạng giao hàng ở đâu?',
      answer: 'Nếu website có mục tài khoản hoặc lịch sử đơn hàng, hãy đăng nhập và mở đơn tương ứng để xem trạng thái mới nhất. Nếu đơn có mã vận đơn, bạn có thể dùng mã đó trên kênh tra cứu của đơn vị vận chuyển. Trường hợp chưa có thông tin theo dõi hoặc trạng thái không cập nhật trong thời gian dài, hãy liên hệ bộ phận hỗ trợ và cung cấp mã đơn hàng.',
      group: 'Vận chuyển'
    },
    {
      id: 'faq-payment-01',
      question: 'Website hỗ trợ những phương thức thanh toán nào?',
      answer: 'Các phương thức thanh toán khả dụng sẽ được hiển thị tại bước thanh toán, chẳng hạn thanh toán khi nhận hàng (COD), chuyển khoản hoặc ví điện tử mô phỏng nếu dự án có triển khai. Chỉ chọn phương thức đang được cung cấp trên giao diện. Trước khi xác nhận, hãy kiểm tra số tiền cuối cùng và hướng dẫn thanh toán đi kèm.',
      group: 'Thanh toán'
    },
    {
      id: 'faq-payment-02',
      question: 'Khi chọn chuyển khoản, tôi cần lưu ý điều gì?',
      answer: 'Hãy đọc kỹ thông tin người nhận, số tài khoản, số tiền và nội dung chuyển khoản được website cung cấp. Không chuyển tiền vào tài khoản từ nguồn không xác thực hoặc theo yêu cầu bất thường ngoài quy trình chính thức. Nếu đây là bản mô phỏng phục vụ học tập, thao tác chuyển khoản có thể chỉ minh họa giao diện và không thực hiện giao dịch ngân hàng thật.',
      group: 'Thanh toán'
    },
    {
      id: 'faq-promotion-01',
      question: 'Làm thế nào để sử dụng mã giảm giá?',
      answer: 'Nhập mã vào ô mã giảm giá tại giỏ hàng hoặc trang thanh toán, sau đó bấm áp dụng. Kiểm tra thông báo của hệ thống và số tiền được giảm trong phần tóm tắt đơn hàng. Mã có thể có điều kiện về thời hạn, giá trị đơn tối thiểu, sản phẩm áp dụng hoặc số lần sử dụng; nếu mã không hợp lệ, hãy kiểm tra chính tả và điều kiện đi kèm.',
      group: 'Khuyến mãi'
    },
    {
      id: 'faq-return-01',
      question: 'Tôi cần làm gì nếu nhận sản phẩm bị lỗi hoặc giao nhầm?',
      answer: 'Hãy giữ lại sản phẩm, bao bì và các phụ kiện liên quan; chụp ảnh tình trạng thực tế nếu có thể. Sau đó liên hệ bộ phận hỗ trợ, cung cấp mã đơn hàng, mô tả vấn đề và hình ảnh minh chứng. Việc đổi hoặc hoàn tiền sẽ được xem xét theo chính sách đổi trả của website và tình trạng cụ thể của sản phẩm.',
      group: 'Đổi trả'
    },
    {
      id: 'faq-account-01',
      question: 'Thông tin cá nhân của tôi được sử dụng như thế nào?',
      answer: 'Thông tin bạn cung cấp được dùng để xử lý đơn hàng, giao hàng, hỗ trợ khách hàng và thực hiện các mục đích được nêu trong chính sách bảo mật. Bạn nên chỉ nhập thông tin cần thiết và không chia sẻ mật khẩu hoặc mã xác thực cho người khác. Với website mô phỏng phục vụ học tập, không nên nhập dữ liệu nhạy cảm hoặc thông tin thanh toán thật.',
      group: 'Tài khoản và bảo mật'
    }
  ];

  window.SV_DATA.policies = [
    {
      id: 'returns',
      title: 'Chính sách đổi trả',
      content: `Văn phòng phẩm SV mong muốn khách hàng nhận được sản phẩm đúng mô tả và trong tình trạng phù hợp. Khi nhận hàng, bạn nên kiểm tra tên sản phẩm, số lượng, mẫu mã và tình trạng bao bì. Nếu sản phẩm bị lỗi, hư hỏng trong quá trình vận chuyển hoặc giao không đúng đơn, vui lòng liên hệ bộ phận hỗ trợ và cung cấp mã đơn hàng cùng hình ảnh minh chứng để được hướng dẫn xử lý.

      Yêu cầu đổi trả được xem xét dựa trên tình trạng thực tế của sản phẩm, thông tin đơn hàng và nguyên nhân phát sinh. Sản phẩm cần được giữ lại cùng bao bì, phụ kiện hoặc chứng từ liên quan nếu có. Với các mặt hàng đã qua sử dụng, bị hư hỏng do bảo quản không đúng cách hoặc không còn đủ thông tin để xác minh, việc hỗ trợ có thể bị giới hạn.

      Sau khi tiếp nhận yêu cầu, bộ phận hỗ trợ sẽ xác nhận thông tin và thông báo phương án phù hợp như đổi sản phẩm, bổ sung hàng còn thiếu hoặc hướng dẫn hoàn tiền khi đáp ứng điều kiện. Thời gian xử lý phụ thuộc vào tình trạng đơn hàng và quá trình xác minh. Khách hàng nên liên hệ sớm sau khi phát hiện vấn đề để việc kiểm tra được thuận lợi. Các điều kiện cụ thể và thời hạn áp dụng cần được xác nhận theo thông báo chính thức của cửa hàng tại thời điểm mua hàng.`
    },
    {
      id: 'shipping',
      title: 'Chính sách vận chuyển',
      content: `Văn phòng phẩm SV tiếp nhận thông tin giao hàng từ khách hàng khi đặt đơn trên website. Khách hàng có trách nhiệm cung cấp họ tên, số điện thoại, địa chỉ và hướng dẫn giao hàng chính xác. Trước khi xác nhận đơn, vui lòng kiểm tra tỉnh/thành, quận/huyện, phường/xã và địa chỉ chi tiết để hạn chế việc giao nhầm hoặc chậm trễ.

      Phí vận chuyển và thời gian giao dự kiến, nếu có, sẽ được hiển thị tại bước thanh toán hoặc trong thông tin xác nhận đơn. Chi phí và thời gian thực tế có thể thay đổi tùy khu vực, khối lượng hàng, lịch hoạt động của đơn vị vận chuyển, ngày nghỉ hoặc các yếu tố ngoài khả năng kiểm soát. Nếu địa chỉ không đầy đủ hoặc không liên hệ được người nhận, đơn hàng có thể cần xác minh lại hoặc giao vào thời điểm khác.

      Khi cần thay đổi địa chỉ hoặc thời gian nhận hàng, khách hàng nên liên hệ bộ phận hỗ trợ càng sớm càng tốt và cung cấp mã đơn. Yêu cầu thay đổi có thể không thực hiện được sau khi đơn đã được bàn giao cho đơn vị vận chuyển. Khi nhận hàng, vui lòng kiểm tra tình trạng gói hàng và phản hồi sớm nếu phát hiện dấu hiệu hư hỏng, thiếu hàng hoặc giao sai. Với các trường hợp phát sinh, cửa hàng sẽ phối hợp xác minh dựa trên thông tin đơn và quy trình vận chuyển liên quan.`
    },
    {
      id: 'privacy',
      title: 'Chính sách bảo mật',
      content: `Văn phòng phẩm SV tôn trọng quyền riêng tư của khách hàng và hướng tới việc chỉ thu thập thông tin cần thiết cho hoạt động của website. Thông tin có thể bao gồm họ tên, số điện thoại, email, địa chỉ giao hàng, nội dung trao đổi hỗ trợ và thông tin đơn hàng. Các dữ liệu này được sử dụng để tiếp nhận đơn, tổ chức giao hàng, phản hồi yêu cầu và duy trì hoạt động của dịch vụ theo mục đích đã thông báo.

      Khách hàng cần bảo vệ thông tin đăng nhập, không chia sẻ mật khẩu hoặc mã xác thực, đồng thời đăng xuất khi sử dụng thiết bị công cộng. Không gửi thông tin nhạy cảm qua kênh không xác thực. Website cần áp dụng biện pháp phù hợp để hạn chế truy cập trái phép và chỉ cho phép người có thẩm quyền xử lý dữ liệu theo nhiệm vụ. Dữ liệu không nên được sử dụng cho mục đích không liên quan nếu chưa có cơ sở phù hợp.

      Khi cần cập nhật hoặc yêu cầu hỗ trợ liên quan đến thông tin cá nhân, khách hàng có thể liên hệ qua kênh hỗ trợ được công bố trên website. Việc lưu giữ và xử lý dữ liệu cần tuân theo mục đích sử dụng và yêu cầu pháp luật hiện hành. Đây là nội dung mẫu cho dự án website học tập; trước khi triển khai kinh doanh thực tế, chủ website cần rà soát quy trình thu thập, bảo vệ, lưu trữ, chia sẻ và xóa dữ liệu để bảo đảm phù hợp với hệ thống thực tế và quy định áp dụng.`
    },
    {
      id: 'payment',
      title: 'Chính sách thanh toán',
      content: `Các phương thức thanh toán khả dụng được thể hiện tại trang thanh toán của Văn phòng phẩm SV. Tùy cấu hình website, khách hàng có thể thấy lựa chọn thanh toán khi nhận hàng (COD), chuyển khoản hoặc ví điện tử. Chỉ sử dụng phương thức đang được hiển thị và làm theo hướng dẫn đi kèm. Trước khi đặt hàng, hãy kiểm tra danh sách sản phẩm, số lượng, giá trị giảm giá, phí vận chuyển và tổng số tiền phải thanh toán.

      Với hình thức COD, khách hàng thanh toán theo hướng dẫn khi nhận hàng. Với hình thức chuyển khoản, cần đối chiếu chính xác thông tin người nhận, số tiền và nội dung chuyển khoản được cung cấp từ kênh chính thức. Không thực hiện giao dịch dựa trên thông tin tài khoản không xác minh được hoặc yêu cầu thanh toán bất thường. Nếu có chênh lệch về số tiền hoặc thông tin đơn hàng, hãy liên hệ bộ phận hỗ trợ trước khi tiếp tục.

      Trạng thái đơn hàng có thể được cập nhật sau khi hệ thống ghi nhận thao tác đặt hàng hoặc xác minh thanh toán. Nếu đã thanh toán nhưng đơn chưa cập nhật, khách hàng nên giữ lại chứng từ giao dịch và cung cấp mã đơn để được kiểm tra. Trong phiên bản mô phỏng phục vụ học tập, các lựa chọn chuyển khoản hoặc ví điện tử có thể chỉ minh họa luồng giao diện, không kết nối tổ chức tài chính và không thực hiện giao dịch thật. Các điều kiện thanh toán thực tế cần được công bố rõ trước khi website vận hành chính thức.`
    }
  ];
})();
