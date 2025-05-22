import styled from "styled-components";

const TabWrapper = styled.div`
  display: flex;
  background: #e5e7eb;
  border-radius: 8px;
  margin: 1rem 0;
`;

const Tab = styled.button<{ active: boolean }>`
  flex: 1;
  padding: 0.6rem;
  font-weight: bold;
  background-color: ${({ active }) => (active ? "#fff" : "#e5e7eb")};
  border-radius: 8px;
  border: none;
  cursor: pointer;
`;

interface TabSwitcherProps {
  activeTab: string;
  onChange: (tab: string) => void;
}

const TabSwitcher = ({ activeTab, onChange }: TabSwitcherProps) => {
  return (
    <TabWrapper>
      <Tab active={activeTab === "QuanLyVe"} onClick={() => onChange("QuanLyVe")}>
        Quản lý vé
      </Tab>
      <Tab active={activeTab === "CaLamViec"} onClick={() => onChange("CaLamViec")}>
        Ca làm việc
      </Tab>
    </TabWrapper>
  );
};

export default TabSwitcher;
