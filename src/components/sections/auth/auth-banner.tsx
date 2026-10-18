import Image from "next/image";
import { Logo } from "@/components/shared/logo";

export function AuthBanner() {
  return (
    <div className="relative hidden lg:flex flex-col justify-between h-full min-h-screen p-10 xl:p-12 overflow-hidden bg-black">
      {/* 1. Ảnh nền sự kiện với lớp Gradient đen sâu cực sang */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?q=80&w=1600&auto=format&fit=crop"
          alt="TicketLuxe Concert Atmosphere by Danny Howe"
          fill
          priority
          sizes="50vw"
          className="object-cover"
        />
        {/* Gradient đen nhẹ ở đỉnh giúp Logo màu trắng luôn nổi bật */}
        <div className="absolute inset-x-0 top-0 h-32 bg-linear-to-b from-black/80 via-black/40 to-transparent" />

        {/* Gradient đen sâu ở chân ảnh giúp text trắng hiển thị sắc nét */}
        <div className="absolute inset-0 bg-linear-to-t from-black via-black/75 via-40% to-transparent" />
      </div>

      {/* 2. Header góc trên: Logo TicketLuxe chữ trắng */}
      <div className="relative z-10">
        <Logo className="text-white hover:opacity-90 transition-opacity" />
      </div>

      {/* 3. Footer góc dưới: Thông điệp thương hiệu tinh tế, chữ trắng tương phản cao */}
      <div className="relative z-10 space-y-3 max-w-lg pb-4">
        <h2 className="text-2xl font-bold tracking-tight text-white xl:text-3xl leading-snug">
          Kết nối đam mê, bùng nổ mọi khoảnh khắc đỉnh cao.
        </h2>
        <p className="text-sm text-white/80 leading-relaxed font-normal">
          Khám phá hàng trăm buổi hòa nhạc, lễ hội âm nhạc và sự kiện nghệ thuật
          độc quyền trên khắp Việt Nam với trải nghiệm vé số Digital Pass chuẩn
          quốc tế.
        </p>
      </div>
    </div>
  );
}
