"use client";

import { useMemo, useState } from "react";

const serviceTabs = ["狗狗洗护", "狗狗造型", "猫咪洗护", "猫咪造型"];
const wechatId = process.env.NEXT_PUBLIC_WECHAT_ID || "请替换为你的微信号";
const wechatQr = process.env.NEXT_PUBLIC_WECHAT_QR || "";

export default function BookingForm() {
  const [activeService, setActiveService] = useState(serviceTabs[0]);
  const [formData, setFormData] = useState({
    petName: "",
    petSize: "",
    bookingTime: "",
    phone: "",
    note: ""
  });
  const [bookingMessage, setBookingMessage] = useState("");
  const [copyStatus, setCopyStatus] = useState("");

  const canOpenWechat = useMemo(() => {
    return typeof navigator !== "undefined" && /mobile|android|iphone|ipad/i.test(navigator.userAgent);
  }, []);

  function updateField(event) {
    const { name, value } = event.target;
    setFormData((current) => ({
      ...current,
      [name]: value
    }));
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      setCopyStatus("预约信息已复制，可以直接粘贴发到微信。");
    } catch {
      setCopyStatus("复制失败，请手动选中下方预约信息发送到微信。");
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const message = [
      "你好，我想预约宠物洗护：",
      `服务项目：${activeService}`,
      `宠物昵称：${formData.petName}`,
      `宠物体型：${formData.petSize}`,
      `预约时间：${formData.bookingTime}`,
      `联系电话：${formData.phone}`,
      `备注：${formData.note || "无"}`
    ].join("\n");

    setBookingMessage(message);
    await copyText(message);
  }

  return (
    <aside className="booking-panel" id="booking" aria-labelledby="booking-title">
      <h2 id="booking-title">预约洗护</h2>
      <p>提交后会自动生成微信预约信息，顾客复制后发到店长微信确认时段。</p>
      <div className="service-tabs" role="tablist" aria-label="服务类型">
        {serviceTabs.map((service) => (
          <button
            className={`service-tab${activeService === service ? " active" : ""}`}
            type="button"
            role="tab"
            aria-selected={activeService === service}
            key={service}
            onClick={() => setActiveService(service)}
          >
            {service}
          </button>
        ))}
      </div>
      <form className="form-grid" onSubmit={handleSubmit}>
        <label>
          宠物昵称
          <input
            name="petName"
            type="text"
            placeholder="例如：奶茶"
            value={formData.petName}
            onChange={updateField}
            required
          />
        </label>
        <label>
          宠物体型
          <select name="petSize" required value={formData.petSize} onChange={updateField}>
            <option value="">请选择</option>
            <option>小型犬 / 幼猫</option>
            <option>中型犬</option>
            <option>大型犬</option>
            <option>长毛猫</option>
          </select>
        </label>
        <label>
          预约时间
          <input
            name="bookingTime"
            type="datetime-local"
            value={formData.bookingTime}
            onChange={updateField}
            required
          />
        </label>
        <label>
          联系电话
          <input
            name="phone"
            type="tel"
            placeholder="请输入手机号"
            value={formData.phone}
            onChange={updateField}
            required
          />
        </label>
        <label>
          备注
          <textarea
            name="note"
            placeholder="是否怕水、掉毛、皮肤敏感等"
            value={formData.note}
            onChange={updateField}
          />
        </label>
        <button className="btn btn-primary" type="submit">
          生成微信预约
        </button>
      </form>

      {bookingMessage && (
        <div className="wechat-result" aria-live="polite">
          <div className="wechat-result-head">
            <strong>发送到微信</strong>
            <span>{copyStatus}</span>
          </div>
          <div className="wechat-card">
            {wechatQr ? (
              <img className="wechat-qr" src={wechatQr} alt="店长微信二维码" />
            ) : (
              <div className="wechat-qr placeholder" aria-label="微信二维码占位">
                微信二维码
              </div>
            )}
            <div>
              <small>店长微信号</small>
              <button className="wechat-id" type="button" onClick={() => copyText(wechatId)}>
                {wechatId}
              </button>
            </div>
          </div>
          <textarea className="booking-message" readOnly value={bookingMessage} />
          <div className="wechat-actions">
            <button className="btn btn-secondary" type="button" onClick={() => copyText(bookingMessage)}>
              复制预约信息
            </button>
            <a className="btn btn-primary" href="weixin://" aria-disabled={!canOpenWechat}>
              打开微信
            </a>
          </div>
        </div>
      )}
    </aside>
  );
}
