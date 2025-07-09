import { useState } from "react";
import { useGetOrg } from "@/Page/Users/hook/useGetOrg";
import { Form, Input, Checkbox, Button } from "antd";
import { docApi } from "@/API/docApi";
import { toast } from "react-toastify";

const Table = () => {
  const { data, isLoading, isError, refetch } = useGetOrg();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);

  const [form] = Form.useForm();

  const orgs = data ?? [];

  const handleAdd = () => {
    form.resetFields();
    setIsEditMode(false);
    setIsModalOpen(true);
  };

  const handleSubmit = async (values: {
    org_name: string;
    description: string;
    is_Active: boolean;
  }) => {
    try {
      const isDuplicateOrg = orgs.some(
        (org) => org.org_name.toLowerCase().trim() === values.org_name.toLowerCase().trim()
      );

      if (isDuplicateOrg) {
        toast.error("Tên tổ chức đã tồn tại!");
        return;
      }

      const payload = {
        ...values,
        start: new Date().toISOString(),
        end: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      };

      console.log("Payload gửi:", payload);

      await docApi.CreateOrg(payload);

      toast.success("Tạo tổ chức thành công!");
      setIsModalOpen(false);
      refetch(); 
    } catch (error: any) {
      console.error("Lỗi gửi API:", error?.response?.data || error.message);
      toast.error(error?.response?.data?.detail || "Tạo tổ chức thất bại!");
    }
  };

  if (isLoading) return <p>Đang tải danh sách tổ chức...</p>;
  if (isError) return <p>Đã xảy ra lỗi khi tải tổ chức.</p>;

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Danh sách tổ chức</h2>

      <button
        onClick={handleAdd}
        className="mb-4 px-4 py-2 bg-green-500 text-white rounded hover:bg-blue-600"
      >
        Thêm tổ chức
      </button>

      {isModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white p-6 rounded shadow-lg w-96">
            <h3 className="text-lg font-semibold mb-4">
              {isEditMode ? "Chỉnh sửa tổ chức" : "Thêm tổ chức mới"}
            </h3>

            <Form
              form={form}
              layout="vertical"
              onFinish={handleSubmit}
              initialValues={{ is_Active: true }}
            >
              <Form.Item
                label="Tên tổ chức"
                name="org_name"
                rules={[
                  { required: true, message: "Vui lòng nhập tên tổ chức" },
                  { min: 3, message: "Tên tổ chức ít nhất 3 ký tự" },
                ]}
              >
                <Input placeholder="Nhập tên tổ chức" />
              </Form.Item>

              <Form.Item
                label="Mô tả"
                name="description"
                rules={[
                  { required: true, message: "Vui lòng nhập mô tả" },
                  { min: 5, message: "Mô tả ít nhất 5 ký tự" },
                ]}
              >
                <Input.TextArea rows={3} placeholder="Nhập mô tả" />
              </Form.Item>

              <Form.Item name="is_Active" valuePropName="checked">
                <Checkbox>Đang hoạt động</Checkbox>
              </Form.Item>

              <div className="flex justify-end space-x-2">
                <Button onClick={() => setIsModalOpen(false)}>Hủy</Button>
                <Button type="primary" htmlType="submit">
                  Lưu
                </Button>
              </div>
            </Form>
          </div>
        </div>
      )}

      <table className="min-w-full table-auto border-collapse border border-gray-300">
        <thead>
          <tr>
            <th className="border border-gray-300 px-4 py-2">Tên tổ chức</th>
            <th className="border border-gray-300 px-4 py-2">Mô tả</th>
            <th className="border border-gray-300 px-4 py-2">Trạng thái</th>
          </tr>
        </thead>
        <tbody>
          {orgs.map((org) => (
            <tr key={org.Id} className="hover:bg-gray-100">
              <td className="border border-gray-300 px-4 py-2">{org.org_name}</td>
              <td className="border border-gray-300 px-4 py-2">{org.description}</td>
              <td
                className={`border border-gray-300 px-4 py-2 ${
                  org.is_Active ? "text-green-600" : "text-red-600"
                }`}
              >
                {org.is_Active ? "Đang hoạt động" : "Ngừng hoạt động"}
              </td>
            </tr>
          ))}
          {orgs.length === 0 && (
            <tr>
              <td colSpan={3} className="text-center p-4">
                Không có dữ liệu tổ chức.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Table;
