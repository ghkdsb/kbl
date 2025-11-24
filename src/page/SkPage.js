import React from 'react';
import Player from './Player';

const Sk_Players = [
  {name: '김선형', image: 'https://kbl.or.kr/files/kbl/players-photo/290407.png'},
  {name: '안영준', image: 'https://kbl.or.kr/files/kbl/players-photo/291084.png'},
  {name: '오재현', image: 'https://kbl.or.kr/files/kbl/players-photo/291368.png'},
  {name: '자밀 워니', image: 'https://kbl.or.kr/files/kbl/players-photo/291248.png'},
  {name: '오세근', image: 'https://kbl.or.kr/files/kbl/players-photo/290450.png'},
  {name: '최원혁', image: 'https://kbl.or.kr/files/kbl/players-photo/290784.png'},
  {name: '최부경', image: 'https://kbl.or.kr/files/kbl/players-photo/290485.png'},
  {name: '김태훈', image: 'https://kbl.or.kr/files/kbl/players-photo/291759.png'},
  {name: '김형빈', image: 'https://kbl.or.kr/files/kbl/players-photo/291303.png'},
  {name: '아이재아 힉스', image: 'https://kbl.or.kr/files/kbl/players-photo/291333.png'},
  {name: '이민서', image: 'https://kbl.or.kr/files/kbl/players-photo/291760.png'},
  {name: '문가온', image: 'https://kbl.or.kr/files/kbl/players-photo/291603.png'}
];

function SkPage() {
  return (
    <Player teamName="서울 SK 나이츠" players={Sk_Players}></Player>
  );
};

export default SkPage;