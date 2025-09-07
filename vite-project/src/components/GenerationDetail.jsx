import React from 'react';
import '../styles/GenerationDetail.css';

const traits = {
  'X世代': ['反論より我慢が当たり前', '上司の背中を見て学ぶ文化'],
  'Y世代': ['個性と自由を重視', 'SNSで自己表現'],
  'Z世代': [
    '阿吽とSNSで愚痴る',
    '自分らしさと多様性の尊重',
    '失敗したくない現実主義',
    'タイパ・コスパ重上主義',
    '「推し活」に熱中',
  ],
};

function GenerationDetail({ generation }) {
  return (
    <div className="detail-container">
      <h2>{generation}の特徴</h2>
      <ul>
        {traits[generation].map((t, i) => (
          <li key={i}>{t}</li>
        ))}
      </ul>
    </div>
  );
}

export default GenerationDetail;
