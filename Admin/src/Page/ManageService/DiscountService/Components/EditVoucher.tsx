import React from 'react';
import { Form, InputNumber, Select, DatePicker, Card, Typography, Row, Col } from 'antd';

const { RangePicker } = DatePicker;
const { Title } = Typography;

const EditDiscountService: React.FC = () => {
  const [form] = Form.useForm();

  return (
    <Card
      title={<Title level={4}>Chỉnh sửa giảm giá </Title>}
      bordered={false}
      style={{ maxWidth: 600, margin: '0 auto', marginTop: 32 }}
    >
      <Form
        layout="vertical"
        form={form}
        initialValues={{
          discount_type: 'PERCENTAGE',
          apply_for_target: 'CHILDREN',
          discount_value_vnd: 0,
          discount_value_another: 25,
        }}
      >
        <Form.Item
          name="dateRange"
          label=" Khoảng thời gian"
          rules={[{ required: true, message: 'Chọn khoảng thời gian' }]}
        >
          <RangePicker showTime style={{ width: '100%' }} />
        </Form.Item>

        <Form.Item name="discount_type" hidden>
          <Select>
            <Select.Option value="PERCENTAGE">Phần trăm</Select.Option>
            <Select.Option value="FIXED">Số tiền cố định</Select.Option>
          </Select>
        </Form.Item>

        <Form.Item
          name="apply_for_target"
          label="Đối tượng áp dụng"
          rules={[{ required: true, message: 'Chọn đối tượng áp dụng' }]}
        >
          <Select placeholder="Chọn đối tượng">
            <Select.Option value="ADULT">Người lớn</Select.Option>
            <Select.Option value="CHILDREN">Trẻ em</Select.Option>
          </Select>
        </Form.Item>

        <Form.Item
          name="discount_value_vnd"
          label="Giảm giá (%)"
          rules={[{ type: 'number', min: 0, max: 100, message: 'Nhập từ 0 đến 100%' }]}
        >
          <InputNumber
            style={{ width: '100%' }}
            placeholder="Nhập phần trăm giảm giá"
            min={0}
            max={100}
          />
        </Form.Item>

        <Form.Item name="discount_value_another" hidden>
          <InputNumber />
        </Form.Item>
      </Form>
    </Card>
  );
};

export default EditDiscountService;
