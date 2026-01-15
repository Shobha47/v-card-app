import React from "react";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";

function DeleteConfirm({ isDeleteOpen, onClose, onDelete }) {
  if (!isDeleteOpen) return null; // Do not render if the modal is not open

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white rounded-lg shadow-lg p-6 w-80 mx-6">
        <h2 className="flex justify-center text-lg font-semibold text-gray-800 mb-4">
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <svg
              width="30"
              height="30"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient
                  id="gradient1"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="0%"
                >
                  <stop
                    offset="0%"
                    style={{ stopColor: "#b9250a ", stopOpacity: 1 }}
                  />
                  <stop
                    offset="100%"
                    style={{ stopColor: "#b9250a", stopOpacity: 1 }}
                  />
                </linearGradient>
              </defs>

              <DeleteOutlineIcon
                style={{
                  fontSize: 20,
                  fill: "url(#gradient1)", // Applying the gradient fill
                }}
              />
            </svg>
          </div>
        </h2>
        <p className="text-gray-600 mb-6 font-bold">
          Are you sure you want to delete card permenantly?
        </p>
        <div className="flex justify-between space-x-4">
          <button
            className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-2 px-4 rounded"
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            className="bg-gradient-to-tr from-red-600 to-[#b9250a] shadow-red-500/40 text-white font-semibold py-2 px-4 rounded"
            onClick={onDelete}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default DeleteConfirm;
