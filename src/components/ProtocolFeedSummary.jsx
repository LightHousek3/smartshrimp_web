import { useMemo, useState } from 'react';
import { Flex, Select, Typography } from 'antd';
import { getProtocolFeedTotals } from '../utils/protocolTemplateUtils';

const kg = new Intl.NumberFormat('vi-VN', { maximumFractionDigits: 7 });

const ProtocolFeedSummary = ({ stages, treatment = false }) => {
    const { days, totalKg, biomass } = useMemo(() => getProtocolFeedTotals(stages), [stages]);
    const [selectedDay, setSelectedDay] = useState(null);
    const daily = days.find(({ day }) => day === selectedDay) ?? days[0];
    if (!daily) return <Typography.Text>Phác đồ không có lịch dùng thức ăn.</Typography.Text>;

    const dayLabel = treatment ? 'Ngày điều trị' : 'DOC';
    return (
        <Flex vertical gap={8} className="rounded-lg! bg-slate-50! p-3!">
            <Typography.Text strong>Tổng lượng thức ăn theo kế hoạch</Typography.Text>
            <Flex align="center" justify="space-between" gap={8} wrap>
                <Select
                    aria-label="Ngày xem tổng lượng thức ăn"
                    value={daily.day}
                    onChange={setSelectedDay}
                    options={days.map(({ day }) => ({ value: day, label: `${dayLabel} ${day}` }))}
                />
                <Typography.Text>
                    {daily.kg > 0 && `${kg.format(daily.kg)} kg cố định`}
                    {daily.biomass && (daily.kg > 0 ? ' + liều theo sinh khối' : 'Theo sinh khối')}
                </Typography.Text>
            </Flex>
            <Typography.Text>
                Toàn đợt <strong>{totalKg > 0 ? `${kg.format(totalKg)} kg cố định` : 'Theo sinh khối'}</strong>
            </Typography.Text>
            {biomass && <Typography.Text type="secondary">Phần theo sinh khối được tính khi có số đo hợp lệ.</Typography.Text>}
        </Flex>
    );
};

export default ProtocolFeedSummary;
