const Card = ({
  title,
  value,
  subtitle,
  color,
  icon,
}: {
  title: string;
  value: string;
  subtitle: string;
  color: string;
  icon: string;
}) => (
  <div className="p-4 bg-white border rounded shadow">
    <div className="text-sm font-semibold">{title}</div>
    <div className="flex items-center gap-2 text-xl font-bold">
      {value} <span className="text-2xl">{icon}</span>
    </div>
    <div className={`text-xs mt-1 ${color}`}>{subtitle}</div>
  </div>
);

const TopCards = () => {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <Card
        title="Bán vé hôm nay"
        value="1,234"
        subtitle="12,5% so với hôm qua"
        color="text-green-600"
        icon="📈"
      />
      <Card
        title="Doanh thu hôm nay"
        value="12,345,678"
        subtitle="12,5% so với hôm qua"
        color="text-green-600"
        icon="💲"
      />
      <Card
        title="Thiết bị hoạt động"
        value="4/10"
        subtitle="6 thiết bị đang bảo trì"
        color="text-red-500"
        icon="🖥️"
      />
      <Card
        title="Mã giảm hoạt động"
        value="4"
        subtitle="2 mã sắp hết hạn"
        color="text-yellow-500"
        icon="🎟️"
      />
    </div>
  );
};

export default TopCards;
