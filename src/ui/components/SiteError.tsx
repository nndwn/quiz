import siteError from "./siteError.module.css"
import {type ErrorCode, type ErrorCopyEntry, resolveErrorCopy} from "../../copy/error.ts";
import type {CopyParams} from "../../copy/formatCopy.ts";

export interface SiteErrorProps {
    code?: ErrorCode;
    params?: CopyParams;
    overrides?: Partial<ErrorCopyEntry>;
    onRetry?: () => void;
    onHome?: () => void;
    homeHref?: string;
}

export default function SiteError({
   code = "unknown",
   params,
   overrides,
   onRetry,
   onHome,
   homeHref = "/",
   }: SiteErrorProps) {
    const copy = resolveErrorCopy(code, params, overrides);

    return (
        <main className={siteError.wrapper} role="alert" aria-live="polite">
            <div className={siteError.card}>
                <span className={siteError.icon}>
                     <svg  xmlns="http://www.w3.org/2000/svg" viewBox="0 0 153.39 154.51">
                    <path className={siteError.cls1}
                          d="M1290.06,301.86a110,110,0,0,1,4.41-13.33l-1.41.28s-16.93,4.8-24.84,12.48c0.28,8.3,6.18,14,20.71,17.15A89.23,89.23,0,0,1,1290.06,301.86Z"
                          transform="translate(-1266.66 -170.29)"/>
                    <path className={siteError.cls1} d="M1351,289.57H1351q1.09,1,2.11,1.95Q1352.08,290.54,1351,289.57Z"
                          transform="translate(-1266.66 -170.29)"/>
                    <path className={siteError.cls1}
                          d="M1384.42,300.31a34.92,34.92,0,0,0-8.21-4.21c-7.29,3.47-13.28,6.15-13.28,6.15l0,0a2.47,2.47,0,0,1-.07,1.79c-1.57,3.53-5.42,12.74-4.28,15.83a111.26,111.26,0,0,0,21-7.15c2.24-1,6.61-3.29,9.48-6.39C1388.48,304.34,1387.06,302.33,1384.42,300.31Z"
                          transform="translate(-1266.66 -170.29)"/>
                    <path className={siteError.cls2}
                          d="M1362.84,304c-1.57,3.53-5.42,12.75-4.28,15.83-35.76,8.41-68.5-1.15-68.5-1.15-0.38-.08-0.76-0.15-1.13-0.24a89.34,89.34,0,0,1,1.13-16.59c0.84-4.35,5.77-17.24,8.69-23.91a2.4,2.4,0,0,1,1.92-1.42c12.38-1.52,26.07-3.87,40.91,5.5a118.43,118.43,0,0,1,20.89,19.36A2.49,2.49,0,0,1,1362.84,304Z"
                          transform="translate(-1266.66 -170.29)"/>
                    <path className={siteError.cls1} d="M1290.06,318.7l0.07,0Z" transform="translate(-1266.66 -170.29)"/>
                    <path className={siteError.cls3} d="M1300.66,276.53s23.24-28.84,25.31-34.21,10.83-2.5,13.58,2.38"
                          transform="translate(-1266.66 -170.29)"/>
                    <path className={siteError.cls3} d="M1327.25,240.5a7.74,7.74,0,0,1,8.64-6.88c7.92,0.5,9.46,3.83,9.46,3.83"
                          transform="translate(-1266.66 -170.29)"/>
                    <path className={siteError.cls3} d="M1328.86,236.6s-0.68-5.53,1.61-8.53,11.79-4.46,11.79-4.46"
                          transform="translate(-1266.66 -170.29)"/>
                    <path className={siteError.cls3}
                          d="M1329.13,231.19s-28.13-16.3-35.6-20.77a2.53,2.53,0,0,1-.87-3.44,11.32,11.32,0,0,1,2.91-3.28C1299,201,1316.14,192,1316.14,192s36.83,24.17,40.67,27.58,4.58,6.7,4.83,14-19.37,40.62-19.37,40.62"
                          transform="translate(-1266.66 -170.29)"/>
                    <path className={siteError.cls3}
                          d="M1388.42,249.49a28.59,28.59,0,0,0-1.36-7.71c-1.42-4.83-11.75-25-11.75-25l-10.06-19.94,25.51-3.06s15.31,29.13,18.43,34.75,9.25,26.25,9.38,31.5-10.25,18.13-19.75,24.25-35.87,17.94-35.87,17.94-15.5-19.3-27.94-23.68c0,0,4.56-4.58,18.89-8.44s27-12.11,29.25-12.94,9.75,6.92,10.83,11.08"
                          transform="translate(-1266.66 -170.29)"/>
                    <path className={siteError.cls3}
                          d="M1383.49,256.82a5.17,5.17,0,0,1,6.25-2.94c4.75,1.06,12.75,7.75,12.75,7.75"
                          transform="translate(-1266.66 -170.29)"/>
                    <path className={siteError.cls3} d="M1386.81,253.7s-3.5-9.38,18.44-2.45"
                          transform="translate(-1266.66 -170.29)"/>
                    <path className={siteError.cls2} d="M1300.68,213.77s13.76-13.52,23.78-16.25"
                          transform="translate(-1266.66 -170.29)"/>
                    <path className={siteError.cls2} d="M1369.75,205.81s17.65-3.39,25.64-3.17"
                          transform="translate(-1266.66 -170.29)"/>
                    <path className={siteError.cls4}
                          d="M1292.54,208.32l-9.61-5.94c-0.19-.12-4.94-2.81-4.94-5.62s7.06-9.25,8-8.87a19,19,0,0,1,3.06,2.19s4.25-10.12,7.56-14.19,10.63-6.62,13.56-4.06-1.69,6.75-3.44,8.81-7.56,11.13-7.56,14.06,3.78,4.48,3.78,4.48S1292.61,203.78,1292.54,208.32Z"
                          transform="translate(-1266.66 -170.29)"/>
                    <path className={siteError.cls4}
                          d="M1365.75,196.82s-6.57-12.38-7.38-13.81-1.44-3.06,1.13-4.5,6.75-3.19,7.19-2.56a11.47,11.47,0,0,1,.94,2.19s9.94-6.31,14.69-6.44,13.5,2.38,13.56,5.44-2.69,3.94-6.56,4.38-11.69-.06-14,4.94c-0.6,1.3,2,6.82,3.4,8.82Z"
                          transform="translate(-1266.66 -170.29)"/>
                    <path className={siteError.cls2}
                          d="M1288.92,318.45s-0.24-11.06,1.77-19.07a117.51,117.51,0,0,1,6.3-17l-0.3,0s-25,3.08-28.28,15.19a11.71,11.71,0,0,0-.19,3.66c0.28,8.31,6.16,14,20.71,17.16h0Z"
                          transform="translate(-1266.66 -170.29)"/>
                    <path className={siteError.cls2}
                          d="M1386.56,292.08c-0.34-.26-0.73-0.52-1.14-0.77l-22.48,11a99.06,99.06,0,0,0-6.18,18l1.8-.4a110.86,110.86,0,0,0,21-7.15c2.24-1,6.61-3.29,9.48-6.39C1392.5,302.56,1393.81,297.59,1386.56,292.08Z"
                          transform="translate(-1266.66 -170.29)"/>
                </svg>
                </span>

                <h1 className={siteError.title}>{copy.title}</h1>
                <p className={siteError.message}>{copy.message}</p>
            {/*    {copy.hint && <p className={siteError.hint}>{copy.hint}</p>}
*/}
                <div className={siteError.actions}>
                    {copy.showRetry && onRetry && (
                        <button type="button" onClick={onRetry} className={`btnPrimary ${siteError.btn}`}>
                            {copy.retryLabel}
                        </button>
                    )}

                    {copy.showHome && (
                        onHome ? (
                            <button type="button" onClick={onHome} className={`btnSecondary ${siteError.btn}`}>
                                {copy.homeLabel}
                            </button>
                        ) : (
                            <a href={homeHref} className={`btnSecondary ${siteError.btn}`}>
                                {copy.homeLabel}
                            </a>
                        )
                    )}
                </div>
            </div>
        </main>
    );
}