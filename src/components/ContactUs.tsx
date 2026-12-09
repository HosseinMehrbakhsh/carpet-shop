import styles from "./ContactUs.module.css"

export default function ContactUs() {

  return (
    <section id="contact_us" className="contact_us mb-4 py-xl-3 ">
      <div className="container">
        <div
          className="row align-items-center justify-content-center justify-content-lg-between justify-content-xl-around g-sm-5 g-lg-0">
          <div className="col-12 col-sm-11 col-md-8 col-lg-6 col-xl-5">
            <div className="d-flex flex-column align-items-center justify-content-center">
              <span className={`h4 ${styles.contact_us_title}`}>با ما در ارتباط باشید</span>
              <div className="line my-2 w-50"></div>
              <p className={`${styles.contact_us_detail} text-center lh-lg py-1 col-xl-10 col-xxl-9 mb-0 mb-lg-2`}> برای
                مشاوره، استعلام قیمت، اطلاعات بیشتر یا هماهنگی
                بازدید می‌توانید از راه‌های ارتباطی زیر با ما در تماس باشید.</p>
            </div>

            <div className="row pt-4 g-4 mb-4 mb-sm-0">
              <div className="col-12 col-sm-6 d-flex align-items-center">
                <div className="d-flex align-items-center gap-3 gap-sm-4">
                  <div className={`${styles.contact_us_phone} p-2`}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" className={`bi bi-whatsapp ${styles.footer_icon}`} viewBox="0 0 16 16">
                      <path d="M13.601 2.326A7.85 7.85 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.9 7.9 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.9 7.9 0 0 0 13.6 2.326zM7.994 14.521a6.6 6.6 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.56 6.56 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592m3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.73.73 0 0 0-.529.247c-.182.198-.691.677-.691 1.654s.71 1.916.81 2.049c.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232" />
                    </svg>
                  </div>
                  <div className="d-flex flex-column">
                    <span className={`h6 ${styles.contact_us_item_title}`}>واتساپ / ایتا</span>
                    <span className={`bold ltr ${styles.contact_us_item_number}`}>0912 153 5516</span>
                  </div>
                </div>
              </div>

              <div className="col-12 col-sm-6 d-flex align-items-center">
                <div className="d-flex align-items-center gap-4 ">
                  <div className={`${styles.contact_us_phone} p-2`}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-phone preview-icon"><path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"/></svg>
                  </div>
                  <div className="d-flex flex-column">
                    <span className={`h6 ${styles.contact_us_item_title}`}>تلفن ثابت</span>
                    <span className={`bold ltr ${styles.contact_us_item_number}`}>025 3775 7484</span>
                  </div>
                </div>
              </div>

              <div className="col-9 col-sm-6 d-flex align-items-center order-2 order-sm-1">
                <div className="d-flex align-items-center gap-4">
                  <div className={`${styles.contact_us_phone} p-2`}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-map-pin preview-icon"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/></svg>
                  </div>
                  <div className="d-flex flex-column">
                    <span className={`h6 ${styles.contact_us_item_title}`}>آدرس</span>
                    <span className={`small lh-lg ${styles.contact_us_item_detail}`}>قم، خیابان 19 دی، پاساژ مهدیه،
                      طبقه فوقانی، پلاک 19،
                      تولیدی فرش
                      مهربخش</span>
                  </div>
                </div>
              </div>

              <div className="col-12 col-sm-6 d-flex align-items-center order-1 order-sm-2">
                <div className="d-flex align-items-center gap-4">
                  <div className={`${styles.contact_us_phone} p-2`}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-clock preview-icon"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
                  </div>
                  <div className="d-flex flex-column">
                    <span className={`h6 ${styles.contact_us_detail_item}`}>ساعات کاری</span>
                    <span className={`small bold mb-1 ${styles.contact_us_item_title}`}>شنبه تا پنجشنبه</span>
                    <span className={`small bold ${styles.contact_us_item_detail}`}>10:00 صبح تا 13:30 ظهر</span>
                  </div>
                </div>
              </div>

            </div>
          </div>

          <div className="col-9 col-md-8 col-lg-5 col-xl-4">
            <div className={` d-flex justify-content-center ${styles.map} p-2 p-lg-3`}>
              <iframe title="map-iframe"
                src="https://neshan.org/maps/iframe/places/61d1ba69313bbf83d821fd987650c64e#c34.646-50.887-20z-0p/34.6462736734398/50.88631746629694"
                width="450" height="280" allowFullScreen loading="lazy"></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}