import React, { useEffect } from 'react';
import { Toast as BootstrapToast, Fade } from 'reactstrap';
import './toast.css';

const Toast = ({ isOpen, message, type = 'error', onClose, autoDismiss = true, dismissDuration = 3000 }) => {
  useEffect(() => {
    let timer;
    if (isOpen && autoDismiss) {
      timer = setTimeout(() => {
        onClose();
      }, dismissDuration);
    }
    return () => clearTimeout(timer);
  }, [isOpen, autoDismiss, dismissDuration, onClose]);

  return (
    <div className={`custom-toast-container ${isOpen ? 'show' : ''}`}>
      <Fade in={isOpen} tag="div">
        <BootstrapToast 
          isOpen={isOpen}
          className={`custom-toast ${type}`}
        >
          <div className="toast-header">
            <strong className="me-auto">{type === 'error' ? 'Error' : 'Success'}</strong>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          <div className="toast-body">
            {message}
          </div>
        </BootstrapToast>
      </Fade>
    </div>
  );
};

export default Toast; 