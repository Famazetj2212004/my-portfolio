import React, { useState } from 'react';
import {
  User,
  Mail,
  Phone,
  MapPin,
  Briefcase,
  Code,
  Award,
  ChevronRight,
  CheckCircle2,
  Copy,
  Calendar,
  Cpu,
  Smartphone,
  Database,
  BookOpen,
  ArrowUpRight
} from 'lucide-react';
import avatar from './assets/avatar.png';


export default function App() {
  const [activeTab, setActiveTab] = useState('all');
  const [copiedText, setCopiedText] = useState('');

  const personalInfo = {
    name: "Nguyễn Trung Hiếu",
    title: "Thực tập sinh",
    subtitle: "Năm 4 - Học lực khá",
    dob: "22/01/2004",
    gender: "Nam",
    phone: "0329 751 756",
    email: "hieu.nt07171@sinhvien.hoasen.edu.vn",
    address: "11/10 Liên khu 2-10, Bình Hưng Hòa, TP.HCM",
    education: {
      school: "Trường Đại học Hoa Sen (Hoa Sen University)",
      major: "Công nghệ thông tin",
      status: "Sinh viên năm cuối"
    }
  };

  const skills = {
    backend: [
      { name: "Node.js / Express", level: 7.5 },
      { name: "Thiết kế CSDL (SQL/NoSQL)", level: 8.0 },
      { name: "RESTful API Development", level: 7.5 },
      { name: "Phân tích Quy trình Hệ thống", level: 8.0 }
    ],
    frontend: [
      { name: "React Native (iOS/Android)", level: 7.0 },
      { name: "HTML5 / CSS3 / JavaScript", level: 8.0 },
      { name: "UI/UX & Mobile Responsive", level: 7.5 },
      { name: "Tailwind CSS", level: 7.0 }
    ],
    softSkills: [
      { name: "Tư duy hệ thống", level: 8.5 },
      { name: "Giải quyết sự cố (Troubleshooting)", level: 8.0 },
      { name: "Viết báo cáo kỹ thuật", level: 8.5 },
      { name: "Tự học & Nghiên cứu công nghệ", level: 8.0 }
    ]
  };

  const projects = [
    {
      id: "travel-web",
      title: "Website Quản Lý Dịch Vụ Du Lịch",
      category: "backend",
      duration: "09/2025 - 12/2025",
      role: "Backend Developer",
      tech: ["Node.js", "Express", "MongoDB/SQL", "RESTful API", "System Design"],
      description: "Tham gia xây dựng hệ thống website hỗ trợ việc đặt tour du lịch và vé máy bay trực tuyến ổn định, bảo mật.",
      contributions: [
        "Phân tích quy trình đặt vé máy bay và đặt tour thực tế để thiết kế luồng xử lý thông tin tối ưu trên website.",
        "Xây dựng và tối ưu cấu trúc cơ sở dữ liệu để lưu trữ và quản lý thông tin khách hàng, lịch trình đặt vé và đơn hàng khoa học.",
        "Xử lý các lỗi phát sinh trong quá trình tích hợp hệ thống, viết unit test cơ bản để đảm bảo hệ thống vận hành trơn tru."
      ],
      outcomes: [
        "Nắm vững kỹ năng tổ chức dữ liệu quan hệ và phi quan hệ.",
        "Phát triển tư duy hệ thống và khả năng giải quyết sự cố phát sinh (troubleshooting)."
      ]
    },
    {
      id: "ecommerce-app",
      title: "Ứng Dụng Bán Hàng Đa Nền Tảng",
      category: "frontend",
      duration: "09/2025 - 12/2025",
      role: "Frontend Developer & Technical Reporter",
      tech: ["React Native", "Tailwind CSS", "JavaScript", "UI/UX Design", "Technical Report"],
      description: "Xây dựng ứng dụng di động đa nền tảng (Android/iOS) hỗ trợ khách hàng mua sắm trực tuyến tiện lợi và giao diện quản trị cửa hàng.",
      contributions: [
        "Phát triển giao diện người dùng (UI/UX) trực quan, mượt mà cho các luồng chính: Đăng ký/Đăng nhập, Trang chủ mua sắm, Giỏ hàng và Dashboard quản trị.",
        "Tối ưu hóa hiệu năng hiển thị danh sách sản phẩm và đảm bảo ứng dụng hoạt động mượt mà trên cả iOS và Android.",
        "Đảm nhận vai trò viết báo cáo kỹ thuật, tài liệu hóa cấu trúc frontend và quy trình phát triển sản phẩm."
      ],
      outcomes: [
        "Thành thạo lập trình giao diện di động đa nền tảng đáp ứng tiêu chuẩn trải nghiệm người dùng.",
        "Nâng cao khả năng viết tài liệu kỹ thuật và báo cáo dự án chuyên nghiệp."
      ]
    },
    {
      id: "computer-parts-store",
      title: "Website bán linh kiện máy tính",
      category: "fullstack",
      duration: "05/2026 - 07/2026",
      role: "Full-Stack Developer",
      tech: [
        "C# (.NET)",
        "ASP.NET Core MVC",
        "SQL Server",
        "EF Core 7.0",
        "Razor View",
        "Bootstrap 5",
        "AJAX",
        "Chart.js"
      ],
      description: "Thiết kế và phát triển website bán linh kiện máy tính, tích hợp hệ thống quản lý giỏ hàng, thanh toán, bảo mật phân quyền và dashboard thống kê doanh thu trực quan.",
      contributions: [
        "Database Designer: Thiết kế cấu trúc bảng, thiết lập khóa chính/khóa ngoại trong SQL Server và nạp dữ liệu mẫu.",
        "Backend Developer: Xây dựng luồng xử lý MVC (Controllers); phát triển hệ thống bảo mật/xác thực (AuthController), quản lý giỏ hàng/thanh toán (CartController) và dashboard thống kê doanh thu (AdminController).",
        "Frontend Developer: Thiết kế giao diện Razor View, tối ưu hóa giao diện Tech-theme (CSS) và tích hợp AJAX bất đồng bộ kết hợp biểu đồ động."
      ],
      outcomes: [
        "Tư duy hệ thống: Thành thạo chuẩn hóa RDBMS (quan hệ 1-1, 1-N, N-N); sử dụng Database Transaction đảm bảo tính toàn vẹn dữ liệu (Atomicity).",
        "Xử lý nghiệp vụ nâng cao: Triển khai thuật toán phân trang (PaginatedList.cs), cấu hình đa ngôn ngữ/định dạng tiền tệ (vi-VN) và xử lý dữ liệu Session/JSON.",
        "UI/UX & Trực quan hóa: Thiết kế Dashboard, tối ưu hóa hiệu ứng tương tác phía Client và đồng bộ dữ liệu Backend lên Chart.js."
      ]
    }
  ];

  const handleCopy = (text, type) => {
    const tempTextArea = document.createElement('textarea');
    tempTextArea.value = text;
    document.body.appendChild(tempTextArea);
    tempTextArea.select();
    try {
      document.execCommand('copy');
      setCopiedText(type);
      setTimeout(() => setCopiedText(''), 2000);
    } catch (err) {
      console.error('Không thể sao chép: ', err);
    }
    document.body.removeChild(tempTextArea);
  };

  const filteredProjects = activeTab === 'all'
    ? projects
    : projects.filter(p => p.category === activeTab || p.category === 'fullstack');

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-indigo-500 selection:text-white antialiased">

      {/* Background Orbs and Gradients */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-900/20 rounded-full filter blur-[120px] pointer-events-none"></div>
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-violet-950/30 rounded-full filter blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-10 left-1/3 w-80 h-80 bg-blue-900/10 rounded-full filter blur-[100px] pointer-events-none"></div>

      {/* Navigation Header */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-slate-950/80 border-b border-slate-900 transition-all duration-300">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <img
              src={avatar}
              alt="Avatar"
              className="w-8 h-8 rounded-lg object-cover border border-indigo-500/30 shadow-lg shadow-indigo-600/20"
            />
            <span className="font-bold text-lg tracking-wider bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
              TRUNG HIẾU
            </span>
          </div>
          <nav className="flex space-x-8 text-sm font-medium text-slate-400">
            <a href="#about" className="hover:text-white transition-colors">Giới thiệu</a>
            <a href="#skills" className="hover:text-white transition-colors">Kỹ năng</a>
            <a href="#projects" className="hover:text-white transition-colors">Dự án</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-16 pb-20 md:pt-28 md:pb-32 overflow-hidden">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

            {/* Left Content Column */}
            <div className="lg:col-span-7 text-center lg:text-left space-y-6">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-950/50 border border-indigo-500/30 text-indigo-400 text-xs font-medium">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>Sẵn sàng thực tập ngay tại TP.HCM</span>
              </div>

              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-none">
                Xin chào, tôi là <br />
                <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                  {personalInfo.name}
                </span>
              </h1>

              <p className="text-xl font-medium text-slate-300 md:max-w-2xl">
                {personalInfo.title} • {personalInfo.subtitle}
              </p>

              <p className="text-slate-400 text-base leading-relaxed md:max-w-xl">
                Sinh viên năm cuối ngành Công nghệ thông tin trường Đại học Hoa Sen. Tôi có nền tảng vững vàng về tư duy hệ thống, phân tích cơ sở dữ liệu Backend cùng năng lực phát triển giao diện người dùng Frontend mượt mà. Đam mê học hỏi, luôn nỗ lực giải quyết vấn đề hiệu quả trong từng dòng code.
              </p>

              <div className="flex justify-center lg:justify-start pt-2">
                <a
                  href="#projects"
                  className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-xl flex items-center justify-center space-x-2 transition-all shadow-lg shadow-indigo-600/20 hover:-translate-y-0.5"
                >
                  <span>Xem dự án thực tế</span>
                  <ChevronRight size={16} />
                </a>
              </div>
            </div>

            {/* Right Card Column - Personal Identity Card */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-sm relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-3xl opacity-20 blur-xl group-hover:opacity-30 transition-opacity duration-500"></div>
                <div className="relative bg-slate-900/80 border border-slate-800 rounded-3xl p-6 backdrop-blur-xl hover:border-indigo-500/30 transition-all duration-300">

                  {/* Card Header: Avatar Image & Role */}
                  <div className="flex items-center space-x-4 mb-6">
                    <img
                      src={avatar}
                      alt={personalInfo.name}
                      className="w-16 h-16 rounded-2xl object-cover border border-indigo-500/30 shadow-lg shadow-indigo-500/20"
                    />
                    <div>
                      <h3 className="font-bold text-lg text-slate-100">{personalInfo.name}</h3>
                      <p className="text-xs text-indigo-400 font-medium uppercase tracking-wider">{personalInfo.title}</p>
                    </div>
                  </div>

                  {/* Card Body: Personal details */}
                  <div className="space-y-4 text-sm text-slate-300">
                    <div className="flex items-center space-x-3 py-1.5 border-b border-slate-800/60">
                      <Calendar size={16} className="text-indigo-400 shrink-0" />
                      <div>
                        <span className="text-xs text-slate-500 block">Ngày sinh</span>
                        <span className="font-medium">{personalInfo.dob} ({personalInfo.gender})</span>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3 py-1.5 border-b border-slate-800/60">
                      <BookOpen size={16} className="text-indigo-400 shrink-0" />
                      <div>
                        <span className="text-xs text-slate-500 block">Học vấn</span>
                        <span className="font-medium">{personalInfo.education.school}</span>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3 py-1.5 border-b border-slate-800/60">
                      <MapPin size={16} className="text-indigo-400 shrink-0" />
                      <div>
                        <span className="text-xs text-slate-500 block">Địa chỉ hiện tại</span>
                        <span className="font-medium">{personalInfo.address}</span>
                      </div>
                    </div>

                    {/* Interactive contact widgets */}
                    <div className="pt-2 space-y-2">
                      <div className="flex items-center justify-between p-2 rounded-lg bg-slate-950/60 border border-slate-800/80 hover:border-slate-700 transition-colors">
                        <div className="flex items-center space-x-2 overflow-hidden">
                          <Mail size={14} className="text-slate-400 shrink-0" />
                          <span className="text-xs truncate text-slate-300 select-all">{personalInfo.email}</span>
                        </div>
                        <button
                          onClick={() => handleCopy(personalInfo.email, 'email')}
                          className="p-1.5 hover:bg-slate-800 rounded text-slate-400 hover:text-white transition-colors"
                          title="Sao chép Email"
                        >
                          {copiedText === 'email' ? <span className="text-[10px] text-emerald-400 font-bold">Copied!</span> : <Copy size={13} />}
                        </button>
                      </div>

                      <div className="flex items-center justify-between p-2 rounded-lg bg-slate-950/60 border border-slate-800/80 hover:border-slate-700 transition-colors">
                        <div className="flex items-center space-x-2">
                          <Phone size={14} className="text-slate-400 shrink-0" />
                          <span className="text-xs text-slate-300 font-mono">{personalInfo.phone}</span>
                        </div>
                        <button
                          onClick={() => handleCopy(personalInfo.phone, 'phone')}
                          className="p-1.5 hover:bg-slate-800 rounded text-slate-400 hover:text-white transition-colors"
                          title="Sao chép SĐT"
                        >
                          {copiedText === 'phone' ? <span className="text-[10px] text-emerald-400 font-bold">Copied!</span> : <Copy size={13} />}
                        </button>
                      </div>
                    </div>

                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* About & Education Section */}
      <section id="about" className="py-20 bg-slate-950 border-t border-slate-900/60 relative">
        <div className="max-w-6xl mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-xs font-bold tracking-widest text-indigo-500 uppercase mb-2">Thông tin nền tảng</h2>
            <p className="text-3xl font-bold text-slate-100">Hành Trình & Định Hướng Phát Triển</p>
            <div className="w-12 h-1 bg-indigo-600 mx-auto mt-4 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">

            {/* Education box */}
            <div className="bg-slate-900/40 border border-slate-800/80 p-8 rounded-2xl flex flex-col justify-between">
              <div className="space-y-6">
                <div className="w-12 h-12 bg-indigo-500/10 border border-indigo-500/20 rounded-xl flex items-center justify-center text-indigo-400">
                  <BookOpen size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-100 mb-1">Trường đào tạo</h3>
                  <p className="text-indigo-400 font-medium text-sm">{personalInfo.education.school}</p>
                </div>
                <ul className="space-y-3 text-slate-400 text-sm">
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 size={16} className="text-indigo-500 shrink-0 mt-0.5" />
                    <span><strong>Chuyên ngành:</strong> {personalInfo.education.major}</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 size={16} className="text-indigo-500 shrink-0 mt-0.5" />
                    <span><strong>Niên khóa:</strong> 2022 - 2026 ({personalInfo.education.status})</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 size={16} className="text-indigo-500 shrink-0 mt-0.5" />
                    <span><strong>Mục tiêu:</strong> Tích lũy kinh nghiệm thực tế, hoàn thành tốt các nhiệm vụ dự án thực tập và trở thành nhân viên chính thức.</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Core Values / Work Style */}
            <div className="bg-slate-900/40 border border-slate-800/80 p-8 rounded-2xl flex flex-col justify-between">
              <div className="space-y-6">
                <div className="w-12 h-12 bg-purple-500/10 border border-purple-500/20 rounded-xl flex items-center justify-center text-purple-400">
                  <Cpu size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-100 mb-1">Triết lý học tập & Làm việc</h3>
                  <p className="text-purple-400 font-medium text-sm">Chủ động - Thực tế - Hiệu quả</p>
                </div>
                <ul className="space-y-3 text-slate-400 text-sm">
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 size={16} className="text-purple-500 shrink-0 mt-0.5" />
                    <span><strong>Tìm tòi gốc rễ:</strong> Luôn nỗ lực tìm hiểu cơ chế hoạt động của hệ thống thay vì chỉ viết code chạy được.</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 size={16} className="text-purple-500 shrink-0 mt-0.5" />
                    <span><strong>Coi trọng cơ sở dữ liệu:</strong> Tư duy thiết kế dữ liệu chuẩn hóa, khoa học để hệ thống luôn ổn định và dễ mở rộng.</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 size={16} className="text-purple-500 shrink-0 mt-0.5" />
                    <span><strong>Kỹ năng báo cáo:</strong> Không chỉ lập trình tốt, mà còn viết tài liệu cấu trúc rõ ràng cho các thành viên kế thừa.</span>
                  </li>
                </ul>
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* Projects Section */}
      <section id="projects" className="py-20 bg-slate-950 border-t border-slate-900/40 relative">
        <div className="max-w-6xl mx-auto px-4">

          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <h2 className="text-xs font-bold tracking-widest text-indigo-500 uppercase mb-2">Các sản phẩm thực tế</h2>
              <p className="text-3xl font-bold text-slate-100">Dự án Đóng góp & Kinh nghiệm</p>
              <div className="w-12 h-1 bg-indigo-600 mt-4 rounded-full"></div>
            </div>

            {/* Tab Filter */}
            <div className="flex space-x-1 bg-slate-900 p-1 rounded-xl mt-6 md:mt-0 border border-slate-800">
              <button
                onClick={() => setActiveTab('all')}
                className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all ${activeTab === 'all' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'}`}
              >
                Tất cả dự án
              </button>
              <button
                onClick={() => setActiveTab('backend')}
                className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all ${activeTab === 'backend' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'}`}
              >
                Backend
              </button>
              <button
                onClick={() => setActiveTab('frontend')}
                className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all ${activeTab === 'frontend' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'}`}
              >
                Frontend / Báo cáo
              </button>
            </div>
          </div>

          {/* Grid Layout Projects */}
          <div className="grid grid-cols-1 gap-10">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="bg-slate-900/30 border border-slate-800/80 rounded-2xl p-6 md:p-8 hover:border-slate-700 transition-all duration-300 relative group overflow-hidden"
              >
                {/* Decorative background glow for card */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 rounded-full filter blur-3xl pointer-events-none group-hover:bg-indigo-500/10 transition-colors"></div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                  {/* Left part: Title, Tag, Core info */}
                  <div className="lg:col-span-5 space-y-4">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-slate-950 border border-slate-800 text-slate-300 text-xs font-semibold uppercase tracking-wider">
                      {project.role}
                    </span>

                    <h3 className="text-2xl font-bold text-slate-100 group-hover:text-indigo-400 transition-colors flex items-center">
                      <span>{project.title}</span>
                      <ArrowUpRight size={18} className="ml-1 opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all" />
                    </h3>

                    <p className="text-slate-400 text-sm leading-relaxed">
                      {project.description}
                    </p>

                    <div className="flex items-center space-x-2 text-xs text-slate-400">
                      <Calendar size={14} className="text-slate-500" />
                      <span>{project.duration}</span>
                    </div>

                    <div className="pt-2">
                      <p className="text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wide">Công nghệ / Kỹ năng áp dụng:</p>
                      <div className="flex flex-wrap gap-1.5">
                        {project.tech.map((t, i) => (
                          <span key={i} className="px-2 py-1 text-[11px] bg-indigo-950/40 text-indigo-300 rounded border border-indigo-500/10">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right part: Contributions & Key outcomes */}
                  <div className="lg:col-span-7 space-y-5 lg:pl-6 lg:border-l lg:border-slate-800/60">

                    {/* Contributions block */}
                    <div>
                      <h4 className="text-sm font-semibold text-slate-300 mb-3 flex items-center space-x-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
                        <span>Đóng góp & Trách nhiệm chính</span>
                      </h4>
                      <ul className="space-y-3 text-sm text-slate-400">
                        {project.contributions.map((item, idx) => (
                          <li key={idx} className="flex items-start space-x-3">
                            <span className="text-indigo-400 font-bold shrink-0 mt-0.5">•</span>
                            <span className="leading-relaxed">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Key skills obtained */}
                    <div className="pt-2 border-t border-slate-800/40">
                      <h4 className="text-sm font-semibold text-slate-300 mb-2 flex items-center space-x-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                        <span>Kỹ năng & Giá trị nhận được</span>
                      </h4>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-400">
                        {project.outcomes.map((item, idx) => (
                          <li key={idx} className="flex items-center space-x-2 bg-slate-950/40 p-2 rounded border border-slate-800/50">
                            <CheckCircle2 size={14} className="text-emerald-400 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                  </div>

                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 bg-slate-950 border-t border-slate-900/40 relative">
        <div className="max-w-6xl mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-xs font-bold tracking-widest text-indigo-500 uppercase mb-2">Bộ kỹ năng chuyên môn</h2>
            <p className="text-3xl font-bold text-slate-100">Tự đánh giá đóng góp của tôi ?</p>
            <div className="w-12 h-1 bg-indigo-600 mx-auto mt-4 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            {/* Backend Skills Card */}
            <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl relative overflow-hidden group hover:border-indigo-500/20 transition-all duration-300">
              <div className="flex items-center space-x-3 mb-6">
                <div className="p-2.5 bg-indigo-500/10 rounded-lg text-indigo-400">
                  <Database size={20} />
                </div>
                <h3 className="font-bold text-lg text-slate-100">Phát triển Backend</h3>
              </div>
              <div className="space-y-5">
                {skills.backend.map((skill, index) => (
                  <div key={index} className="space-y-1.5">
                    <div className="flex justify-between text-xs font-medium">
                      <span className="text-slate-300">{skill.name}</span>
                      <span className="text-indigo-400 font-mono font-bold">{skill.level.toFixed(1)}/10</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-indigo-500 to-indigo-400 rounded-full" style={{ width: `${(skill.level / 10) * 100}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Frontend Skills Card */}
            <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl relative overflow-hidden group hover:border-violet-500/20 transition-all duration-300">
              <div className="flex items-center space-x-3 mb-6">
                <div className="p-2.5 bg-violet-500/10 rounded-lg text-violet-400">
                  <Smartphone size={20} />
                </div>
                <h3 className="font-bold text-lg text-slate-100">Phát triển Frontend</h3>
              </div>
              <div className="space-y-5">
                {skills.frontend.map((skill, index) => (
                  <div key={index} className="space-y-1.5">
                    <div className="flex justify-between text-xs font-medium">
                      <span className="text-slate-300">{skill.name}</span>
                      <span className="text-violet-400 font-mono font-bold">{skill.level.toFixed(1)}/10</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-violet-500 to-violet-400 rounded-full" style={{ width: `${(skill.level / 10) * 100}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Soft Skills Card */}
            <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl relative overflow-hidden group hover:border-emerald-500/20 transition-all duration-300">
              <div className="flex items-center space-x-3 mb-6">
                <div className="p-2.5 bg-emerald-500/10 rounded-lg text-emerald-400">
                  <Award size={20} />
                </div>
                <h3 className="font-bold text-lg text-slate-100">Kỹ năng bổ trợ</h3>
              </div>
              <div className="space-y-5">
                {skills.softSkills.map((skill, index) => (
                  <div key={index} className="space-y-1.5">
                    <div className="flex justify-between text-xs font-medium">
                      <span className="text-slate-300">{skill.name}</span>
                      <span className="text-emerald-400 font-mono font-bold">{skill.level.toFixed(1)}/10</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400 rounded-full" style={{ width: `${(skill.level / 10) * 100}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-8">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0 text-xs text-slate-500">
          <div>
            <p>© {new Date().getFullYear()} - Nguyễn Trung Hiếu.</p>
          </div>
          <div className="flex space-x-6">
            <span className="hover:text-slate-300 cursor-pointer">Bảo mật thông tin</span>
            <span className="hover:text-slate-300 cursor-pointer">Cập nhật lần cuối: 07/2026</span>
          </div>
        </div>
      </footer>

    </div>
  );
}