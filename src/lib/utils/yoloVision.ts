import { YOLO } from '@ultralytics/yolo';

/**
 * Loads a YOLO model file (.onnx or converted format supported by @ultralytics/yolo).
 */
export async function loadModel(modelUrl: string): Promise<YOLO> {
	return await YOLO.load(modelUrl);
}
