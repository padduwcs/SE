/* Danh sách các buổi — nguồn duy nhất cho mục lục và nút chuyển bài.
   Thêm buổi mới: thêm một phần tử, đặt status "ready" khi trang đã soạn xong. */
window.COURSE = {
  title: "Nhập môn Công nghệ Phần mềm",
  short: "Intro2SE",
  lessons: [
    {
      n: 1, file: "buoi-1-gioi-thieu.html", status: "ready",
      vi: "Công nghệ phần mềm là gì?", en: "Introduction",
      q: "Viết được code rồi, tại sao còn cần cả một ngành kỹ thuật để làm phần mềm?",
      topics: ["Khủng hoảng phần mềm", "Thuộc tính phần mềm tốt", "4 hoạt động cơ bản", "Web · Mobile · Agentic SE", "Đạo đức nghề nghiệp"]
    },
    {
      n: 2, file: "buoi-2-quy-trinh.html", status: "ready",
      vi: "Quy trình phần mềm", en: "Software Processes",
      q: "Sắp xếp các hoạt động làm phần mềm theo cách nào, và khi nào chọn cách nào?",
      topics: ["Mô hình quy trình", "Các hoạt động", "Đối phó với thay đổi", "Cải tiến quy trình"]
    },
    {
      n: 3, file: "buoi-3-ky-nghe-yeu-cau.html", status: "ready",
      vi: "Kỹ nghệ yêu cầu", en: "Requirements Engineering",
      q: "Làm sao biết chính xác hệ thống phải làm gì, và ghi lại thế nào để không ai hiểu sai?",
      topics: ["Yêu cầu chức năng / phi chức năng", "Thu thập yêu cầu", "Đặc tả", "Thẩm định", "Quản lý thay đổi"]
    },
    {
      n: 4, file: "buoi-4-mo-hinh-hoa.html", status: "soon",
      vi: "Mô hình hóa hệ thống", en: "System Modelling",
      q: "Vẽ hệ thống ra sao để mỗi người nhìn vào đều hiểu giống nhau?",
      topics: ["Context", "Interaction", "Structural", "Behavioral", "Model-driven"]
    },
    {
      n: 5, file: "buoi-5-kien-truc.html", status: "soon",
      vi: "Thiết kế kiến trúc", en: "Architectural Design",
      q: "Chia hệ thống thành những khối nào và nối chúng với nhau ra sao?",
      topics: ["Quyết định kiến trúc", "Các góc nhìn", "Mẫu kiến trúc", "Kiến trúc ứng dụng"]
    },
    {
      n: 6, file: "buoi-6-agile.html", status: "soon",
      vi: "Phát triển phần mềm linh hoạt", en: "Agile Software Development",
      q: "Làm sao giao phần mềm nhanh khi yêu cầu thay đổi liên tục?",
      topics: ["Phương pháp Agile", "Kỹ thuật Agile", "Quản lý dự án Agile", "Mở rộng Agile"]
    }
  ]
};
