export const PLATFORM_NAME = '콕콕콕!';

// KakaoTalk keeps a link image by its address, on its servers and on each phone, so a redrawn assets/kakao-*.png needs a
// new address: raise this with every redraw (2 = 흰·검정·회색·연두 그림, 2026-11-29). Source: Kakao DevTalk answers that
// the share debugger clears page data but not image thumbnails, and that a ?v= on the image address makes a new one.
export const SHARE_IMAGE_VERSION = '2';

export const CLUBS = [
  {
    slug: 'suncok19',
    name: '썬콕19',
    subtitle: '일요 배드민턴 모임',
    schedule: '일요일',
    defaultPlace: '당고개 배드민턴체육관',
    adminIdBinding: 'CLUB_ADMIN_ID',
    adminPinBinding: 'CLUB_ADMIN_PIN',
    authPepperBinding: 'CLUB_AUTH_PEPPER',
  },
];
