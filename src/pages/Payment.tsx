import React, { useState } from 'react';
import styles from './Payment.module.css';

const Payment: React.FC = () => {
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvc, setCvc] = useState('');
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Оплата отправлена (демо).');
  };

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <h1>Оплата программы</h1>
        <p className={styles.subtitle}>Введите данные карты</p>
        <form className={styles.form} onSubmit={handleSubmit}>
          <label className={styles.label}>
            Номер карты
            <input
              className={styles.input}
              type="text"
              inputMode="numeric"
              value={cardNumber}
              onChange={(e) => setCardNumber(e.target.value)}
              placeholder="0000 0000 0000 0000"
              required
            />
          </label>
          <div className={styles.row}>
            <label className={styles.label}>
              Срок
              <input
                className={styles.input}
                type="text"
                value={expiry}
                onChange={(e) => setExpiry(e.target.value)}
                placeholder="MM/YY"
                required
              />
            </label>
            <label className={styles.label}>
              CVC
              <input
                className={styles.input}
                type="password"
                value={cvc}
                onChange={(e) => setCvc(e.target.value)}
                placeholder="123"
                required
              />
            </label>
          </div>
          <label className={styles.label}>
            Имя на карте
            <input
              className={styles.input}
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="IVAN IVANOV"
              required
            />
          </label>
          <button type="submit" className={styles.payButton}>
            Оплатить
          </button>
        </form>
      </div>
    </div>
  );
};

export default Payment;

