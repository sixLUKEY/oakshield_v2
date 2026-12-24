import guarding from './guarding.webp';
import guardingSmall from './guarding-480.webp';
import event from './event.webp';
import eventSmall from './event-480.webp';
import alarm from './alarm.webp';
import alarmSmall from './alarm-480.webp';
import camera from './cctv.webp';
import cameraSmall from './cctv-480.webp';
import response from './vehicle-rear.webp';
import responseSmall from './vehicle-rear-480.webp';
import side from './vehicle-side.webp';
import sideSmall from './vehicle-side-480.webp';
import gatehouse from './gatehouse.webp';
import gatehouseSmall from './gatehouse-420.webp';

type Picture = { src: string; srcset: string };
const picture = (src: string, width: number, small: string, smallWidth = 480): Picture => ({
	src,
	srcset: `${small} ${smallWidth}w, ${src} ${width}w`
});

export const serviceImages: Record<string, Picture> = {
	'commercial-industrial-security': picture(guarding, 764, guardingSmall),
	'event-security': picture(event, 764, eventSmall),
	'alarm-installation': picture(alarm, 764, alarmSmall),
	'cctv-surveillance': picture(camera, 768, cameraSmall),
	'monitoring-response': picture(response, 690, responseSmall)
};

/** Cards put their title over the picture, so they need one without lettering at the bottom. */
export const cardImages: Record<string, Picture> = {
	...serviceImages,
	'monitoring-response': picture(side, 960, sideSmall)
};

export const gatehousePicture = picture(gatehouse, 607, gatehouseSmall, 420);
