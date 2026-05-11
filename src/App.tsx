import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate, Link } from 'react-router-dom';
import { Search, Plus, Menu, MessageSquare, Star, BookUser, LayoutGrid, BellOff } from 'lucide-react';

function AuthScreen({ type }: { type: 'login' | 'register' }) {
  const isRegister = type === 'register';
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center font-sans overflow-hidden bg-white">
      {/* ẢNH NỀN (BACKGROUND) - THAY LINK ẢNH CỦA BẠN VÀO THUỘC TÍNH src */}
      <div className="absolute inset-0 z-0 w-full h-full">
        <img 
          src="https://images.unsplash.com/photo-1543807535-eceef0bc6599?q=80&w=1200&auto=format&fit=crop" 
          className="w-full h-full object-cover object-bottom" 
          alt="background" 
        />
      </div>

      {/* Content */}
      <div className="w-full max-w-[320px] z-10 flex flex-col items-center mt-[-8vh]">
        {/* LOGO - THAY LINK ẢNH LOGO CỦA BẠN VÀO THUỘC TÍNH src */}
        <div className="w-[84px] h-[84px] rounded-[20px] overflow-hidden relative shadow-sm mb-6 bg-white/50">
          <img 
            src="https://placehold.co/168x168/fbe7ee/ed1b90?text=LOGO" 
            alt="Logo" 
            className="w-full h-full object-cover"
          />
        </div>

        {isRegister && (
          <h1 className="text-[28px] font-medium text-[#111] mb-[32px]">Đăng ký</h1>
        )}

        {/* Inputs */}
        <div className={`w-full flex flex-col gap-[14px] ${!isRegister ? 'mt-[16px]' : ''}`}>
          <input 
            type="text" 
            placeholder={isRegister ? "SĐT" : "Số điện thoại"} 
            className="w-full h-[42px] px-3.5 bg-white border border-[#d2d2d2] rounded-[4px] text-[15px] placeholder-[#8e8e8e] focus:outline-none focus:border-[#ed1b90] focus:ring-1 focus:ring-[#ed1b90]/20 transition-all font-sans"
          />
          <input 
            type="password" 
            placeholder={isRegister ? "Đặt mật khẩu" : "Mật khẩu"} 
            className="w-full h-[42px] px-3.5 bg-white border border-[#d2d2d2] rounded-[4px] text-[15px] placeholder-[#8e8e8e] focus:outline-none focus:border-[#ed1b90] focus:ring-1 focus:ring-[#ed1b90]/20 transition-all font-sans"
          />
        </div>

        {/* Action Button */}
        <button 
          onClick={() => navigate('/chat')}
          className="mt-[32px] px-8 min-w-[170px] h-[40px] bg-[#ed1b90] hover:bg-[#d81682] rounded-full text-white font-medium text-[15px] shadow-sm transition-transform active:scale-95"
        >
          {isRegister ? "Đăng ký & Đăng nhập" : "Đăng nhập"}
        </button>

        {/* Footer Text */}
        <div className="mt-[48px] text-center text-[#8e8e8e] text-[15px] leading-[22px]">
          {isRegister ? (
            <p>
              Đã có tài khoản?{' '}
              <Link to="/login" className="cursor-pointer hover:text-[#666] transition-colors">Đăng nhập</Link>
            </p>
          ) : (
            <>
              <p className="cursor-pointer hover:text-[#666] transition-colors">Đăng nhập bằng quét mã</p>
              <p>
                Chưa có tài khoản?{' '}
                <Link to="/register" className="cursor-pointer hover:text-[#666] transition-colors">Đăng ký</Link>
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

const chats = [
  { id: 1, name: 'Biên Hòa', time: '7/1/2026 15:17', msg: 'Chuyên Viên Vân Nhi đã bật tắt tiếng n...', type: 'fwb', unread: 0, muted: false },
  { id: 2, name: 'OnnClub', time: 'Vừa xong', msg: 'Tài khoản hệ thống đã mời vào nhó...', type: 'group', unread: 877, muted: true },
  { id: 3, name: 'Đắk Nông FWB', time: '17/1/2026 21:51', msg: 'Chuyên Viên Vân Nhi đã bật tắt tiếng n...', type: 'group2', unread: 0, muted: false },
  { id: 4, name: 'Văn', time: '17/1/2026 20:06', msg: 'Oke', type: 'default', unread: 0, muted: false },
  { id: 5, name: 'Hoàng Mai HN', time: '16/1/2026 22:15', msg: 'Chuyên Viên Vân Nhi đã bật tắt tiếng n...', type: 'fwb', unread: 0, muted: false },
  { id: 6, name: 'KẾT NỐI FWB', time: '15/1/2026 23:01', msg: 'Chuyên Viên Vân Nhi đã bật tắt tiếng n...', type: 'group2', unread: 0, muted: false },
  { id: 7, name: 'winko', time: '15/1/2026 21:01', msg: '2 bên trao đổi thống nhất lịch hẹn rồi b...', type: 'default', unread: 0, muted: false },
  { id: 8, name: 'Ly Ly', time: '15/1/2026 21:00', msg: 'Tôi làChuyên Viên Vân Nhi', type: 'avatar1', unread: 0, muted: false },
  { id: 9, name: 'Quận 2 HCM', time: '15/1/2026 20:57', msg: '', type: 'group3', unread: 0, muted: false }, // Using group3 for slight variation
  { id: 10, name: 'Long', time: '15/1/2026 18:50', msg: 'Vậy cũng dắt được sao', type: 'default', unread: 0, muted: false },
  { id: 11, name: 'Quận 8 HCM', time: '15/1/2026 18:49', msg: '', type: 'group2', unread: 0, muted: false },
];

const Avatar = ({ type }: { type: string }) => {
  if (type === 'fwb') {
    return (
      <div className="w-12 h-12 rounded-full border border-sky-400 bg-white flex items-center justify-center shrink-0">
        <span className="text-[#f04f43] font-bold text-sm italic relative right-[-2px]">F</span>
        <span className="text-[#0190f3] font-bold text-sm italic absolute bottom-[7px] left-[7px]">w</span>
        <span className="text-[#f04f43] font-bold text-sm italic relative top-[2px]">B</span>
      </div>
    );
  }
  if (type === 'group') {
    return (
      <div className="w-12 h-12 relative shrink-0">
        <div className="absolute top-0 right-0 w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-[10px] border border-white z-10 overflow-hidden">
          <svg className="w-full h-full text-blue-500 mt-2" fill="currentColor" viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" /></svg>
        </div>
        <div className="absolute bottom-0 left-0 w-7 h-7 rounded-full bg-green-200 flex items-center justify-center text-[10px] border border-white z-20 overflow-hidden">
          <svg className="w-full h-full text-green-600 mt-2" fill="currentColor" viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" /></svg>
        </div>
        <div className="absolute bottom-0 right-0 w-7 h-7 rounded-full bg-red-200 flex items-center justify-center text-[10px] border border-white z-30 overflow-hidden">
          <svg className="w-full h-full text-red-500 mt-2" fill="currentColor" viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" /></svg>
        </div>
        {/* Decorative backgrounds to look like multi-user icon */}
        <div className="absolute top-1 left-1 w-5 h-5 rounded-full bg-yellow-200 z-0"></div>
      </div>
    );
  }
  if (type === 'group2') {
    return (
      <div className="w-12 h-12 relative shrink-0">
        <div className="absolute top-0 left-0 w-8 h-8 rounded-full bg-pink-100 border-2 border-white flex justify-center items-end overflow-hidden z-10">
          <div className="w-4 h-4 bg-gray-400 rounded-full mb-1"></div>
        </div>
        <div className="absolute bottom-0 right-0 w-8 h-8 rounded-full border-2 border-white overflow-hidden z-20">
          <img src="https://i.pravatar.cc/150?u=a04258114e29026702d" alt="avatar" className="w-full h-full object-cover" />
        </div>
      </div>
    );
  }
  if (type === 'group3') {
      return (
        <div className="w-12 h-12 relative shrink-0">
        <div className="absolute top-0 right-0 w-8 h-8 rounded-full overflow-hidden border-2 border-white z-10">
          <img src="https://i.pravatar.cc/150?u=a04258114e29026702e" alt="avatar" className="w-full h-full object-cover" />
        </div>
        <div className="absolute bottom-0 left-0 w-8 h-8 rounded-full bg-pink-100 border-2 border-white flex justify-center items-end overflow-hidden z-20">
          <div className="w-4 h-4 rounded-full border-2 border-pink-300 mb-[2px] bg-white flex justify-center items-center"><div className="w-1 h-1 bg-pink-400 rounded-full"></div></div>
        </div>
      </div>
      )
  }
  if (type === 'avatar1') {
    return (
      <div className="w-12 h-12 rounded-full bg-white border border-gray-200 overflow-hidden shrink-0 flex items-center justify-center shadow-sm">
        <svg viewBox="0 0 100 100" className="w-10 h-10">
          <circle cx="50" cy="50" r="45" fill="none" stroke="#000" strokeWidth="3"/>
          <circle cx="35" cy="40" r="5" fill="#000"/>
          <circle cx="65" cy="40" r="5" fill="#000"/>
          <path d="M 35 65 Q 50 75 65 65" fill="none" stroke="#000" strokeWidth="3"/>
          <path d="M 30 75 Q 50 85 70 75" fill="none" stroke="#000" strokeWidth="3"/>
        </svg>
      </div>
    );
  }
  return (
    <div className="w-12 h-12 rounded-full bg-[#dfe2e7] flex items-center justify-center shrink-0 overflow-hidden">
      <svg className="w-10 h-10 text-[#aeb6c0] mt-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
      </svg>
    </div>
  );
};

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/register" replace />} />
        <Route path="/register" element={<AuthScreen type="register" />} />
        <Route path="/login" element={<AuthScreen type="login" />} />
        <Route path="/chat" element={<ChatApp />} />
      </Routes>
    </BrowserRouter>
  );
}

function ChatApp() {
  return (
    <div className="flex h-screen w-full bg-white font-sans text-sm overflow-hidden select-none">
      
      {/* Sidebar - Fix width 64px, very slightly gray background */}
      <div className="w-[64px] bg-[#eaedf0] border-r border-[#d4d8dd] flex-shrink-0 flex flex-col items-center py-4 z-20">
        
        {/* Profile Avatar with Badge */}
        <div className="relative mb-6 cursor-pointer">
          <div className="w-[44px] h-[44px] rounded-full overflow-hidden shadow-sm">
             <img src="https://i.pravatar.cc/150?u=a04258114e29026702d" alt="Profile" className="w-full h-full object-cover" />
          </div>
          <div className="absolute -top-1 -right-2 bg-[#ff3b30] text-white text-[10px] font-bold px-1.5 py-0.5 min-w-[20px] text-center rounded-full border-2 border-[#eaedf0]">
            910
          </div>
        </div>

        {/* Navigation Items */}
        <div className="flex flex-col gap-6 w-full items-center">
          
          {/* Active Item - Trò chuyện */}
          <div className="flex flex-col items-center gap-1 cursor-pointer group">
            <div className="relative">
              <MessageSquare className="w-7 h-7 text-[#f04f43] fill-[#f04f43]/10" strokeWidth={1.5} />
              <div className="absolute top-0 right-0 w-2.5 h-2.5 bg-[#f04f43] border border-[#eaedf0] rounded-full"></div>
            </div>
            <span className="text-[10px] text-[#f04f43] font-medium leading-none">Trò chuyện</span>
          </div>

          <div className="flex flex-col items-center gap-1 cursor-pointer group hover:text-[#081c36] text-[#7589a3] transition-colors">
            <Star className="w-7 h-7 group-hover:text-[#081c36] transition-colors" strokeWidth={1.5} />
            <span className="text-[10px] font-medium leading-none">Yêu thích</span>
          </div>

          <div className="flex flex-col items-center gap-1 cursor-pointer group hover:text-[#081c36] text-[#7589a3] transition-colors">
            <BookUser className="w-7 h-7 group-hover:text-[#081c36] transition-colors" strokeWidth={1.5} />
            <span className="text-[10px] font-medium leading-none">Danh bạ</span>
          </div>

          <div className="flex flex-col items-center gap-1 cursor-pointer group hover:text-[#081c36] text-[#7589a3] transition-colors">
            <div className="w-7 h-7 rounded bg-pink-100 flex items-center justify-center text-pink-500 overflow-hidden">
               <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/>
                  <path d="M15.5 13.5c0 1.93-1.57 3.5-3.5 3.5s-3.5-1.57-3.5-3.5 1.57-3.5 3.5-3.5 3.5 1.57 3.5 3.5zm-5 0c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5-.67-1.5-1.5-1.5-1.5.67-1.5 1.5z"/>
               </svg>
            </div>
            <span className="text-[10px] font-medium leading-none">Trang chủ</span>
          </div>

        </div>

        <div className="mt-auto pb-2 cursor-pointer text-[#7589a3] hover:text-[#081c36] transition-colors">
          <Menu className="w-7 h-7" strokeWidth={1.5} />
        </div>

      </div>

      {/* Chat List - 340px width on desktop */}
      <div className="flex-1 md:flex-none md:w-[340px] border-r border-[#d4d8dd] flex flex-col bg-white overflow-hidden relative">
        
        {/* Header */}
        <div className="h-[64px] shrink-0 px-4 flex items-center justify-between bg-white z-10 border-b border-transparent">
          <h1 className="text-[20px] font-medium text-[#081c36]">OnnClub</h1>
          <div className="flex items-center gap-4 text-[#081c36]">
            <Search className="w-5 h-5 cursor-pointer stroke-[2.5]" />
            <Plus className="w-6 h-6 cursor-pointer stroke-[2]" />
          </div>
        </div>

        {/* Scrollable List */}
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          {chats.map((chat) => (
            <div key={chat.id} className="h-[74px] flex items-center px-4 hover:bg-[#f3f5f6] cursor-pointer group transition-colors">
              <Avatar type={chat.type} />
              
              <div className="flex-1 min-w-0 ml-3 flex flex-col justify-center h-full border-b border-[#f3f5f6] group-last:border-0 relative">
                 <div className="flex items-center justify-between mt-1">
                    <div className="flex items-center gap-1.5 min-w-0 pr-2">
                       <span className="text-[15px] font-semibold text-[#081c36] truncate">{chat.name}</span>
                       {chat.muted && <BellOff className="w-3.5 h-3.5 text-[#b0b8c1] shrink-0" />}
                    </div>
                    <span className="text-[12px] text-[#7589a3] shrink-0 mb-0.5">{chat.time}</span>
                 </div>
                 
                 <div className="flex items-center justify-between mt-[2px]">
                    <p className="text-[13px] text-[#7589a3] truncate pr-4 flex-1">
                       {chat.msg}
                    </p>
                    {chat.unread > 0 && (
                      <div className="bg-[#b3bac6] text-white text-[10px] font-bold px-[6px] h-[16px] flex items-center justify-center rounded-full leading-none shrink-0 shadow-sm">
                        {chat.unread >= 1000 ? '999+' : chat.unread}
                      </div>
                    )}
                 </div>
                 {/* Remove the duplicate absolute unread badge, keep it simpler */}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Content Area - Desktop Only */}
      <div className="hidden md:flex flex-1 bg-[#f0f2f5] items-center justify-center relative">
        <div className="max-w-[400px] w-full relative">
           {/* Recreating the illustration loosely with SVG to match vibe since we don't have the original asset */}
           <svg viewBox="0 0 400 300" className="w-full h-auto drop-shadow-xl" fill="none" xmlns="http://www.w3.org/2000/svg">
              <g id="Illustration" transform="translate(50, 40)">
                 {/* background abstract shapes */}
                 <circle cx="280" cy="100" r="30" fill="#f8f9fa" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="4 4" />
                 <line x1="280" y1="70" x2="280" y2="130" stroke="#e2e8f0" strokeWidth="1" />
                 <line x1="250" y1="100" x2="310" y2="100" stroke="#e2e8f0" strokeWidth="1" />
                 
                 <rect x="270" y="150" fill="transparent" stroke="#d1d5db" strokeWidth="1" width="20" height="30" />
                 <rect x="260" y="180" fill="transparent" stroke="#d1d5db" strokeWidth="1" width="40" height="5" />

                 <rect x="20" y="100" fill="#fff" stroke="#d1d5db" strokeWidth="1" width="40" height="25" rx="4" />
                 <line x1="25" y1="110" x2="55" y2="110" stroke="#d1d5db" strokeWidth="2" strokeLinecap="round" />
                 <line x1="25" y1="118" x2="45" y2="118" stroke="#d1d5db" strokeWidth="2" strokeLinecap="round" />
                 <path d="M40 125 L45 135 L50 125 Z" fill="#fff" stroke="#d1d5db" strokeWidth="1" />

                 <rect x="20" y="160" fill="transparent" stroke="#d1d5db" strokeWidth="1" width="60" height="5" />
                 <rect x="35" y="130" fill="transparent" stroke="#d1d5db" strokeWidth="1" width="10" height="30" />
                 <rect x="50" y="130" fill="transparent" stroke="#d1d5db" strokeWidth="1" width="20" height="30" />
                 
                 {/* Person styling based on second image (blue shirt, dark pants, sitting) */}
                 {/* Legs */}
                 <path d="M120 180 L140 150 L180 150 L200 180" fill="none" stroke="#2c3e50" strokeWidth="16" strokeLinejoin="round" />
                 <path d="M180 150 L190 200 L210 200" fill="none" stroke="#2c3e50" strokeWidth="16" strokeLinejoin="round" />
                 <path d="M140 150 L140 210 L160 210" fill="none" stroke="#2c3e50" strokeWidth="14" strokeLinejoin="round" />
                 
                 {/* Body */}
                 <path d="M160 80 Q190 80, 180 150 L140 150 Q130 90, 160 80" fill="#82caff" />
                 
                 {/* Arms */}
                 <path d="M160 90 Q120 100, 90 90 Q65 120, 70 130" fill="none" stroke="#82caff" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
                 <path d="M170 90 Q190 120, 195 150" fill="none" stroke="#82caff" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
                 
                 {/* Head */}
                 <circle cx="160" cy="70" r="14" fill="#fff" stroke="#2c3e50" strokeWidth="4" />
                 <path d="M150 70 A10 10 0 0 1 170 70" fill="none" stroke="#2c3e50" strokeWidth="4" />
                 <circle cx="155" cy="65" r="4" fill="#2c3e50" />
                 
                 {/* Hands / Feet (simplistic) */}
                 <path d="M70 130 L65 135 M70 130 L75 135" stroke="#2c3e50" strokeWidth="2" strokeLinecap="round" />
                 <circle cx="195" cy="155" r="3" fill="#2c3e50" />
                 
                 <path d="M160 215 L145 220 L150 210" fill="#2c3e50" />
                 <path d="M210 205 L195 210 L200 200" fill="#2c3e50" />

                 <path d="M165 60 Q175 60, 175 75 Q175 90, 165 90" fill="#2c3e50" />
                 <circle cx="165" cy="55" r="8" fill="#2c3e50" />

              </g>
           </svg>
        </div>
      </div>

    </div>
  );
}
