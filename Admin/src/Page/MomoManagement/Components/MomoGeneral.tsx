import React, { useState } from 'react';
import { Card, Typography, Space, Divider, Button, message, Tooltip } from 'antd';
import { CopyOutlined, EyeOutlined, EyeInvisibleOutlined } from '@ant-design/icons';
import 'antd/dist/reset.css';
import { useGetMomo } from '../Hooks/useGetMomo';

import Loading from '@/Components/Loading';
import TextBigTitle from '@/Components/TextBigTitle/TextBigTitle';

const MomoGeneral: React.FC = () => {
  const [showSecretKey, setShowSecretKey] = useState(false);
  const [messageApi, contextHolder] = message.useMessage();

  const { data, isLoading, error } = useGetMomo();

  console.log(data);
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    messageApi.success('Đã sao chép vào clipboard!');
  };

  const renderField = (label: string, value: string, isSecret: boolean = false) => (
    <div className="flex items-center justify-between py-2">
      <div className="flex-1">
        <Typography.Text strong className="text-gray-700">
          {label}:
        </Typography.Text>{' '}
        <Typography.Text className="text-gray-600 break-all">
          {isSecret && !showSecretKey ? '********' : value}
        </Typography.Text>
      </div>
      <div className="flex items-center space-x-2">
        {isSecret && (
          <Tooltip title={showSecretKey ? 'Ẩn khóa bí mật' : 'Hiển thị khóa bí mật'}>
            <Button
              type="text"
              icon={showSecretKey ? <EyeInvisibleOutlined /> : <EyeOutlined />}
              onClick={() => setShowSecretKey(!showSecretKey)}
            />
          </Tooltip>
        )}
        <Tooltip title="Sao chép">
          <Button type="text" icon={<CopyOutlined />} onClick={() => copyToClipboard(value)} />
        </Tooltip>
      </div>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto p-6 bg-gray-50 h-[50rem] ">
      {contextHolder}
      <Card
        className="rounded-2xl h-[45rem]  overflow-x-auto shadow-lg"
        styles={{ body: { padding: '32px' } }}
      >
        <Typography.Title level={2} className="text-center mb-8 text-gray-800 font-semibold">
          Thông tin thanh toán MoMo
        </Typography.Title>
        {isLoading && <Loading />}

        {data && !isLoading && !error ? (
          <Space direction="vertical" size="middle" className="w-full">
            {renderField('Tên tổ chức', data.org_name)}
            <Divider className="my-2" />
            {renderField('Tên miền MoMo', data.momoDomain)}
            <Divider className="my-2" />
            {renderField('ID', data.id, true)}
            <Divider className="my-2" />
            {renderField('Mã đối tác', data.partnerCode, true)}
            <Divider className="my-2" />
            {renderField('URL chuyển hướng', data.redirectUrl)}
            <Divider className="my-2" />
            {renderField('URL IPN', data.ipnUrl)}
            <Divider className="my-2" />
            {renderField('Khóa bí mật', data.secretKey, true)}
            <Divider className="my-2" />
            {renderField('Khóa truy cập', data.accessKey, true)}

          </Space>
        ) : (
          <div className="mt-10">
            <TextBigTitle
              $fontSize="30px"
              $color="#d9d9d9"
              $fontWeight="300"
              $textalign="center"
              title="Không có thông tin"
            />
          </div>
        )}
      </Card>
    </div>
  );
};

export default MomoGeneral;
