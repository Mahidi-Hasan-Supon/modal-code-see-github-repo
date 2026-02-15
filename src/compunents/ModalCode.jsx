import React, { useRef } from 'react';

const ModalCode = () => {
    const modalRef = useRef(null);

  // open modal
  const handleOpen = () => {
    modalRef.current.showModal();
  };

  // close modal
  const handleClose = () => {
    modalRef.current.close();
  };

    return (
           <div className="flex items-center justify-center min-h-screen bg-gray-100">
      {/* Open Button */}
      <button
        onClick={handleOpen}
        className="btn btn-primary"
      >
        Open Modal
      </button>

      {/* Modal */}
      <dialog ref={modalRef} className="modal">
        <div className="modal-box">
          <h3 className="text-lg font-bold">Hello 👋</h3>
          <p className="py-4">
            This is a simple DaisyUI modal using useRef.
          </p>

          <div className="modal-action">
            <button
              onClick={handleClose}
              className="btn"
            >
              Close
            </button>
          </div>
        </div>
      </dialog>
    </div>
    );
};

export default ModalCode;