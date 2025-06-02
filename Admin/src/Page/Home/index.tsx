import React from 'react';

function AboutPage() {
  return (
    <div className="max-w-xl p-6 mx-auto mt-16 font-sans text-center bg-white rounded-lg shadow-md">
      <h1 className="mb-4 text-3xl font-bold text-gray-800">
        Chào mừng đến với trang giới thiệu của tôi
      </h1>
      <p className="mb-6 text-lg leading-relaxed text-gray-600">
        Đây là một trang giới thiệu đơn giản được xây dựng bằng React và Tailwind CSS. Mục tiêu là
        giúp bạn làm quen với cách tạo component và sử dụng Tailwind để style.
      </p>
      <img
        className="mx-auto mb-6 rounded-md"
        src="https://source.unsplash.com/random/400x200?technology"
        alt="Technology"
      />
      <p className="italic text-gray-500">Cảm ơn bạn đã ghé thăm!</p>
    </div>
  );
}

export default AboutPage;
