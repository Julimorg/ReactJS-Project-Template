import { toast } from 'react-toastify';

export type errorsMessage = {
  key: string;
  messages: string[];
};

export const showToastErrors = (errors: any) => {
  if (!errors) return;

  
  if (Array.isArray(errors)) {
    errors.forEach((err) => {
      if (err.description) {
        toast.error(`${err.description}`);
      } else if (err.code) {
        toast.error(err.code);
      }
    });
    return;
  }

  
  if (errors.message) {
    toast.error(errors.message);
  }

  // Dạng { errors: [{ key, messages }] }
  if (Array.isArray(errors.errors)) {
    errors.errors.forEach((err: errorsMessage) => {
      err.messages.forEach((msg: string) => {
        toast.error(`${err.key} - ${msg}`);
      });
    });
  }
};
