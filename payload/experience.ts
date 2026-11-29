import { IExperience } from './types';

const experience: IExperience.Payload = {
  disable: false,
  disableTotalPeriod: false,
  list: [
    {
      title: '로민(Lomin)',
      id: 'lomin',
      href: 'https://www.lomin.ai/',
      positions: [
        {
          title: 'Backend Engineer',
          startedAt: '2025-11',
          descriptions: [
            {
              content:
                'Document AI 서비스의 배포, 서빙, 운영 전반에 참여하며, 추론 파이프라인과 고객사 시스템 연동을 위한 백엔드 설계와 구현을 담당했습니다',
              weight: 'MEDIUM',
            },
            {
              content:
                '일 추론 대상 약 8만 문서의 분산 처리를 강화하고, 작업 상태 관리와 실패 지점 재처리를 솔루션 기능으로 구현했습니다',
              weight: 'MEDIUM',
            },
            {
              content:
                '삼성증권 퇴직연금 문서 자동화에서 문서 파일 관리, AI-OCR 결과의 업무별 가공, 검증, 시스템 연동을 초기 설계부터 구현, 운영까지 담당했습니다',
            },
            {
              content:
                '추론 관련 서비스의 이미지 버전과 고객사별 배포 구성을 관리하는 운영 플랫폼에서 서버사이드 Image Registry, Git 연동, Lomin CLI를 개발했습니다',
            },
            {
              content:
                'GT(Ground Truth)와 추론 결과를 비교하는 AI 성능평가와 처리속도 측정에 참여했습니다',
            },
          ],
          skillKeywords: [
            'Python',
            'FastAPI',
            'Kotlin',
            'Spring',
            'Docker',
            'RDB',
            'Redis',
            'Celery',
            'MinIO',
            'PostgreSQL',
            'Oracle',
          ],
        },
      ],
    },
    {
      title: '아이엠티소프트',
      id: 'imt-freelance',
      href: 'https://www.imtsoft.co.kr/',
      positions: [
        {
          title: 'Freelancer Backend Engineer',
          startedAt: '2024-11',
          endedAt: '2025-03',
          descriptions: [
            {
              content: '기존 KIOSK 팀 요청으로 VAN 확장과 자사 포인트에 합류했습니다',
              weight: 'MEDIUM',
            },
            {
              content:
                '개발 리드 설계 아래 자사 포인트 적립과 사용 기능의 구현 방향을 보태며, 잔액 정합성(트랜잭션, 멱등)을 성능보다 우선했습니다',
            },
          ],
          skillKeywords: ['Spring', 'Kotlin', 'Docker', 'AWS', 'RDB'],
        },
      ],
    },
    {
      title: '테너시티즈(스페이스비앤비)',
      id: 'tenacity',
      positions: [
        {
          title: 'Backend Engineer',
          startedAt: '2023-09',
          endedAt: '2024-08',
          descriptions: [
            {
              content:
                '웹과 백오피스의 백엔드를 맡았습니다. 배포와 AWS 운영을 백엔드와 한 흐름으로 붙여, 작은 팀의 개발과 운영의 관리 지점를 줄였습니다',
              weight: 'MEDIUM',
            },
            {
              content:
                '서비스 서버와 NoSQL 저장소를 직접 운영하며 장애와 배포를 백엔드 업무로 처리했습니다',
            },
          ],
          skillKeywords: ['Spring', 'Kotlin', 'Docker', 'AWS', 'RDB', 'NoSQL'],
        },
      ],
    },
    {
      title: '아이엠티소프트',
      id: 'imt-kiosk',
      href: 'https://www.imtsoft.co.kr/',
      positions: [
        {
          title: 'KIOSK Team Web Developer',
          startedAt: '2021-09',
          endedAt: '2023-08',
          descriptions: [
            {
              content: '레거시 ASP와 KIOSK를 유지보수하며 결제 수집 경로를 전용 서버로 통일했습니다',
              weight: 'MEDIUM',
            },
            { content: 'KIOSK 오류를 현장에서 파악할 수 있도록 자가진단 프로그램 개발' },
            {
              content:
                '일관된 신규팀원 채용을 위한 기술면접 문서 작성, 실제 오류상황을 도식하여 면접자에게 제공',
            },
          ],
          skillKeywords: ['Spring', 'Java', 'React', 'JavaScript', 'AWS', 'RDB'],
        },
      ],
    },
  ],
};

export default experience;
