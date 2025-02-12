import React, { useEffect, useState, useRef } from "react";
import api from "../constants/api";
import "../styles/medicalFilesPopup.css";

const MedicalFilesPopup = ({ isOpen, onClose, examinationId }) => {
  const [medicalFiles, setMedicalFiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [expandedImage, setExpandedImage] = useState(null);
  const [scale, setScale] = useState(1);
  const [translate, setTranslate] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [startPos, setStartPos] = useState({ x: 0, y: 0 });
  const imageContainerRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      fetchMedicalFiles();
    }
  }, [isOpen]);

  const fetchMedicalFiles = async () => {
    setLoading(true);
    try {
      const response = await api.get(`/api/medical-files/examination/${examinationId}`);
      if (response.data && response.data.length > 0) {
        setError("");
        setMedicalFiles(response.data);
      } else {
        setError("No images saved.");
        setMedicalFiles([]);
      }
    } catch (err) {
      setError("Failed to load medical files.");
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);
    formData.append("examinationId", examinationId);

    setUploading(true);
    try {
      await api.post("/api/medical-files/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      fetchMedicalFiles();
    } catch (err) {
      setError("Failed to upload file.");
    } finally {
      setUploading(false);
    }
  };

  const openImage = (filePath) => {
    setExpandedImage(filePath);
  };

  const closeExpandedImage = () => {
    setExpandedImage(null);
    setScale(1);
    setTranslate({ x: 0, y: 0 });
  };

  const handleWheel = (e) => {
    e.preventDefault();
    const scaleChange = e.deltaY < 0 ? 1.1 : 0.9;
    const newScale = Math.max(0.1, Math.min(scale * scaleChange, 4));

    const mousePoint = imageContainerRef.current.getBoundingClientRect();
    const mouseX = e.clientX - mousePoint.left;
    const mouseY = e.clientY - mousePoint.top;

    const newTranslateX = (mouseX - translate.x) * (newScale / scale - 1);
    const newTranslateY = (mouseY - translate.y) * (newScale / scale - 1);

    setScale(newScale);
    setTranslate({
      x: translate.x - newTranslateX,
      y: translate.y - newTranslateY,
    });
  };

  const handleMouseDown = (e) => {
    e.preventDefault();
    setIsDragging(true);
    setStartPos({ x: e.clientX, y: e.clientY });
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;

    const dx = e.clientX - startPos.x;
    const dy = e.clientY - startPos.y;

    setTranslate({
      x: translate.x + dx,
      y: translate.y + dy,
    });

    setStartPos({ x: e.clientX, y: e.clientY });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
  };

  const handleDoubleClick = () => {
    setScale(1);
    setTranslate({ x: 0, y: 0 });
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h3>Medical Files</h3>
        {loading ? (
          <p>Loading...</p>
        ) : error ? (
          <p className="error-message">{error}</p>
        ) : medicalFiles.length > 0 ? (
          <div className="medical-files-container">
            {medicalFiles.map((file, index) => (
              <div
                key={index}
                className="medical-file"
                onClick={() => openImage(file.filePath)}
              >
                <img src={file.filePath} alt={`Medical file ${index + 1}`} />
              </div>
            ))}
          </div>
        ) : (
          <p>No medical files available.</p>
        )}

        <div className="file-upload">
          <label className="upload-btn">
            {uploading ? "Uploading..." : "Add Image"}
            <input type="file" onChange={handleFileUpload} hidden />
          </label>
        </div>

        <button className="close-btn" onClick={onClose}>Close</button>
      </div>

      {/* Expanded Image Modal */}
      {expandedImage && (
        <div className="expanded-image-modal" onClick={closeExpandedImage}>
          <div
            className="expanded-image-container"
            ref={imageContainerRef}
            onClick={(e) => e.stopPropagation()}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onMouseDown={handleMouseDown}
            onMouseUp={handleMouseUp}
            onWheel={handleWheel}
            onDoubleClick={handleDoubleClick}
          >
            <img
              src={expandedImage}
              alt="Expanded"
              className="expanded-image"
              style={{
                transform: `translate(${translate.x}px, ${translate.y}px) scale(${scale})`,
                transition: isDragging ? "none" : "transform 0.3s ease", // Remove transition while dragging
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default MedicalFilesPopup;
