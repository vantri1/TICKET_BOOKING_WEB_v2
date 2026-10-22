import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, Ticket, Users, Calendar } from "lucide-react";

export default function OrganizationsHomePage() {
  return (
    <>
      <div className="space-y-6">
        <div>
          <p className="text-xs uppercase font-bold tracking-wider text-muted-foreground">
            Tổng quan
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground mt-1">
            Dashboard Tổ Chức
          </h1>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xs font-medium text-muted-foreground">
                Tổng doanh thu
              </CardTitle>
              <DollarSign className="size-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">128.450.000₫</div>
              <p className="text-[11px] text-emerald-500 mt-1">
                +14.2% so với tháng trước
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xs font-medium text-muted-foreground">
                Vé đã xuất
              </CardTitle>
              <Ticket className="size-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">1.420 vé</div>
              <p className="text-[11px] text-muted-foreground mt-1">
                Trên 3 sự kiện đang chạy
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xs font-medium text-muted-foreground">
                Tỷ lệ lấp đầy
              </CardTitle>
              <Users className="size-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">86.5%</div>
              <p className="text-[11px] text-emerald-500 mt-1">
                Tỷ lệ lấp đầy ghế cao
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xs font-medium text-muted-foreground">
                Sự kiện hoạt động
              </CardTitle>
              <Calendar className="size-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">4 sự kiện</div>
              <p className="text-[11px] text-muted-foreground mt-1">
                1 sự kiện sắp diễn ra
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
      <div className="space-y-6">
        <div>
          <p className="text-xs uppercase font-bold tracking-wider text-muted-foreground">
            Tổng quan
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground mt-1">
            Dashboard Tổ Chức
          </h1>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xs font-medium text-muted-foreground">
                Tổng doanh thu
              </CardTitle>
              <DollarSign className="size-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">128.450.000₫</div>
              <p className="text-[11px] text-emerald-500 mt-1">
                +14.2% so với tháng trước
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xs font-medium text-muted-foreground">
                Vé đã xuất
              </CardTitle>
              <Ticket className="size-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">1.420 vé</div>
              <p className="text-[11px] text-muted-foreground mt-1">
                Trên 3 sự kiện đang chạy
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xs font-medium text-muted-foreground">
                Tỷ lệ lấp đầy
              </CardTitle>
              <Users className="size-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">86.5%</div>
              <p className="text-[11px] text-emerald-500 mt-1">
                Tỷ lệ lấp đầy ghế cao
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xs font-medium text-muted-foreground">
                Sự kiện hoạt động
              </CardTitle>
              <Calendar className="size-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">4 sự kiện</div>
              <p className="text-[11px] text-muted-foreground mt-1">
                1 sự kiện sắp diễn ra
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
      <div className="space-y-6">
        <div>
          <p className="text-xs uppercase font-bold tracking-wider text-muted-foreground">
            Tổng quan
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground mt-1">
            Dashboard Tổ Chức
          </h1>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xs font-medium text-muted-foreground">
                Tổng doanh thu
              </CardTitle>
              <DollarSign className="size-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">128.450.000₫</div>
              <p className="text-[11px] text-emerald-500 mt-1">
                +14.2% so với tháng trước
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xs font-medium text-muted-foreground">
                Vé đã xuất
              </CardTitle>
              <Ticket className="size-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">1.420 vé</div>
              <p className="text-[11px] text-muted-foreground mt-1">
                Trên 3 sự kiện đang chạy
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xs font-medium text-muted-foreground">
                Tỷ lệ lấp đầy
              </CardTitle>
              <Users className="size-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">86.5%</div>
              <p className="text-[11px] text-emerald-500 mt-1">
                Tỷ lệ lấp đầy ghế cao
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xs font-medium text-muted-foreground">
                Sự kiện hoạt động
              </CardTitle>
              <Calendar className="size-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">4 sự kiện</div>
              <p className="text-[11px] text-muted-foreground mt-1">
                1 sự kiện sắp diễn ra
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
      <div className="space-y-6">
        <div>
          <p className="text-xs uppercase font-bold tracking-wider text-muted-foreground">
            Tổng quan
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground mt-1">
            Dashboard Tổ Chức
          </h1>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xs font-medium text-muted-foreground">
                Tổng doanh thu
              </CardTitle>
              <DollarSign className="size-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">128.450.000₫</div>
              <p className="text-[11px] text-emerald-500 mt-1">
                +14.2% so với tháng trước
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xs font-medium text-muted-foreground">
                Vé đã xuất
              </CardTitle>
              <Ticket className="size-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">1.420 vé</div>
              <p className="text-[11px] text-muted-foreground mt-1">
                Trên 3 sự kiện đang chạy
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xs font-medium text-muted-foreground">
                Tỷ lệ lấp đầy
              </CardTitle>
              <Users className="size-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">86.5%</div>
              <p className="text-[11px] text-emerald-500 mt-1">
                Tỷ lệ lấp đầy ghế cao
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xs font-medium text-muted-foreground">
                Sự kiện hoạt động
              </CardTitle>
              <Calendar className="size-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">4 sự kiện</div>
              <p className="text-[11px] text-muted-foreground mt-1">
                1 sự kiện sắp diễn ra
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
