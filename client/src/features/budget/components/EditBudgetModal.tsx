import { Modal, Form, Input, Button } from 'antd';
import type React from 'react';
import { useEffect } from 'react';
import type {
  BudgetObjectType,
  BudgetUpdateInput,
} from '../../../object-types/budget/budget.type';
import { FIELD_REQUIRED_TEXT } from '../../../common/constant';

type Props = {
  open: boolean;
  onCancel: () => void;
  onUpdate: (values: BudgetUpdateInput) => void;
  initialValues?: BudgetObjectType;
  loading?: boolean;
};

export const EditBudgetModal: React.FC<Props> = ({
  open,
  onCancel,
  onUpdate,
  initialValues,
  loading,
}) => {
  const [form] = Form.useForm<BudgetUpdateInput>();

  useEffect(() => {
    if (open && initialValues) {
      form.setFieldsValue(initialValues);
    }
  }, [open, initialValues, form]);

  return (
    <Modal
      open={open}
      title="Edit Budget"
      onCancel={onCancel}
      footer={false}
      destroyOnHidden
      centered={true}
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={onUpdate}
        initialValues={initialValues}
      >
        <Form.Item<BudgetUpdateInput>
          label="Budget Name"
          name="name"
          rules={[{ required: true, message: FIELD_REQUIRED_TEXT }]}
        >
          <Input placeholder="My budget" />
        </Form.Item>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
          }}
        >
          <Button onClick={onCancel} disabled={loading}>
            Cancel
          </Button>
          <Button
            type="primary"
            htmlType="submit"
            loading={loading}
            className="modal-save-button"
          >
            Save Changes
          </Button>
        </div>
      </Form>
    </Modal>
  );
};
