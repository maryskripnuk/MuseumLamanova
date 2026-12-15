'use client';

import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

const bookingSchema=z.object({name:z.string().trim().min(2,'Введите имя (не менее 2 символов).').max(60,'Слишком длинное имя.').regex(/^[\p{L}\p{M}][\p{L}\p{M}\s'’.-]*$/u,'Используйте буквы, пробел, дефис или апостроф.'),email:z.email('Введите корректный адрес почты.').max(254,'Слишком длинный адрес почты.'),phone:z.string().refine(value=>{const digits=value.replace(/\D/g,'');return digits.length===11&&digits.startsWith('7')},'Введите номер в формате +7 (999) 123-45-67.'),session:z.string().min(1,'Выберите дату.'),quantity:z.number().int().min(1).max(30)});
const paymentSchema=z.object({method:z.enum(['card','qr']),cardNumber:z.string().optional(),expiry:z.string().optional(),cvc:z.string().optional(),decline:z.boolean().optional()}).superRefine((value,ctx)=>{if(value.method!=='card')return;if(!/^4242 ?4242 ?4242 ?4242$/.test(value.cardNumber||''))ctx.addIssue({code:'custom',path:['cardNumber'],message:'Для демооплаты введите 4242 4242 4242 4242.'});if(!/^12\/?30$/.test(value.expiry||''))ctx.addIssue({code:'custom',path:['expiry'],message:'Введите тестовый срок 12/30.'});if(!/^000$/.test(value.cvc||''))ctx.addIssue({code:'custom',path:['cvc'],message:'Введите тестовый CVC 000.'});});
type Booking=z.infer<typeof bookingSchema>;
type Payment=z.infer<typeof paymentSchema>;
type Step='booking'|'payment'|'success'|'declined';
const formatSession=(value:string)=>new Intl.DateTimeFormat('ru-RU',{dateStyle:'long',timeStyle:'short',timeZone:'Europe/Moscow'}).format(new Date(value));
const money=(value:number)=>new Intl.NumberFormat('ru-RU').format(value)+' ₽';
const onlyDigits=(value:string,max:number)=>value.replace(/\D/g,'').slice(0,max);
const formatCard=(value:string)=>onlyDigits(value,16).replace(/(\d{4})(?=\d)/g,'$1 ');
const formatExpiry=(value:string)=>{const digits=onlyDigits(value,4);return digits.length>2?`${digits.slice(0,2)}/${digits.slice(2)}`:digits};
const formatPhone=(value:string)=>{let digits=onlyDigits(value,12);if(!digits)return '';if(digits[0]==='8')digits=`7${digits.slice(1)}`;else if(digits[0]!=='7')digits=`7${digits}`;digits=digits.slice(0,11);const rest=digits.slice(1);if(!rest)return '+7';let result=`+7 (${rest.slice(0,3)}`;if(rest.length>=3)result+=')';if(rest.length>3)result+=` ${rest.slice(3,6)}`;if(rest.length>6)result+=`-${rest.slice(6,8)}`;if(rest.length>8)result+=`-${rest.slice(8,10)}`;return result};

export function EventRegistrationForm({dates,price=0}:{dates:string[];price?:number}){
  const [step,setStep]=useState<Step>('booking');
  const [booking,setBooking]=useState<Booking|null>(null);
  const form=useForm<Booking>({resolver:zodResolver(bookingSchema),defaultValues:{session:dates[0]||'',quantity:1}});
  const payment=useForm<Payment>({resolver:zodResolver(paymentSchema),defaultValues:{method:'card',cardNumber:'',expiry:'',cvc:'',decline:false}});
  const quantity=form.watch('quantity')||1;
  const paymentMethod=payment.watch('method');
  const amount=price*Number(quantity);
  const error=(id:string,message?:string)=><small className="field-error" id={id} role="alert">{message||''}</small>;
  const proceed=form.handleSubmit(values=>{setBooking(values);setStep('payment')});
  const pay=payment.handleSubmit(values=>setStep(values.decline?'declined':'success'));
  const retry=()=>{payment.setValue('decline',false);payment.clearErrors();setStep('payment')};

  return <section className="booking" id="booking" aria-labelledby="booking-title">
    <div className="booking-intro"><p className="meta">{step==='booking'?'Запись на событие':step==='payment'?'Оплата · демонстрационный режим':step==='success'?'Заявка оформлена':'Платёж отклонён'}</p><h2 id="booking-title">{step==='booking'?(dates.length?'Билеты и запись':'Событие завершилось'):step==='payment'?'Оплата участия':step==='success'?'Спасибо за запись':'Не удалось оплатить'}</h2><p className="muted">{price?`Стоимость участия — ${money(price)} за человека.`:'Оставьте контакты, чтобы музей мог связаться с вами.'}</p>{step==='payment'&&<p className="muted">Демонстрационная оплата: списаний и отправки данных не происходит.</p>}</div>

    {step==='booking'&&<form className="booking-form" onSubmit={proceed} noValidate>
      {!!dates.length&&<label>Дата и время<select aria-invalid={Boolean(form.formState.errors.session)} aria-describedby="booking-session-error" {...form.register('session')}>{dates.map(date=><option key={date} value={date}>{formatSession(date)}</option>)}</select>{error('booking-session-error',form.formState.errors.session?.message)}</label>}
      <label>Имя<input autoComplete="name" maxLength={60} aria-invalid={Boolean(form.formState.errors.name)} aria-describedby="booking-name-error" {...form.register('name',{onChange:event=>{const value=event.target.value.replace(/[^\p{L}\p{M}\s'’.-]/gu,'').slice(0,60);if(value!==event.target.value)form.setValue('name',value,{shouldValidate:true})}})}/>{error('booking-name-error',form.formState.errors.name?.message)}</label>
      <label>Эл. почта<input type="email" autoComplete="email" maxLength={254} aria-invalid={Boolean(form.formState.errors.email)} aria-describedby="booking-email-error" {...form.register('email',{onChange:event=>{const value=event.target.value.replace(/\s/g,'');if(value!==event.target.value)form.setValue('email',value,{shouldValidate:true})}})}/>{error('booking-email-error',form.formState.errors.email?.message)}</label>
      <label>Телефон<Controller control={form.control} name="phone" render={({field})=><input type="tel" inputMode="tel" autoComplete="tel" placeholder="+7 (___) ___-__-__" maxLength={18} value={field.value||''} onBlur={field.onBlur} aria-invalid={Boolean(form.formState.errors.phone)} aria-describedby="booking-phone-error" onChange={event=>field.onChange(formatPhone(event.target.value))}/>}/>{error('booking-phone-error',form.formState.errors.phone?.message)}</label>
      <label>Количество билетов<select aria-invalid={Boolean(form.formState.errors.quantity)} aria-describedby="booking-quantity-error" {...form.register('quantity',{valueAsNumber:true})}>{Array.from({length:30},(_,index)=>index+1).map(n=><option key={n} value={n}>{n}</option>)}</select>{error('booking-quantity-error',form.formState.errors.quantity?.message)}</label>
      <p className="total"><span>Итого</span><strong>{money(amount)}</strong></p>
      <button className="action" type="submit" disabled={!dates.length}>Записаться <span className="link-arrow" aria-hidden="true">↗</span></button>
    </form>}

    {step==='payment'&&booking&&<form className="payment-form" onSubmit={pay} noValidate>
      <p className="order-summary">{booking.session&&formatSession(booking.session)} · {booking.quantity} {booking.quantity===1?'билет':booking.quantity<5?'билета':'билетов'} · {money(amount)}</p>
      <fieldset className="payment-choice" aria-invalid={Boolean(payment.formState.errors.method)} aria-describedby="payment-method-error"><legend>Способ оплаты</legend><label><input type="radio" value="card" aria-describedby="payment-method-error" {...payment.register('method')}/>Картой</label><label><input type="radio" value="qr" aria-describedby="payment-method-error" {...payment.register('method')}/>По QR-коду</label></fieldset>{error('payment-method-error',payment.formState.errors.method?.message)}
      <div className="payment-methods">
        {paymentMethod==='card'&&<div className="payment-card">
          <label>Номер тестовой карты<Controller control={payment.control} name="cardNumber" render={({field})=><input inputMode="numeric" autoComplete="cc-number" placeholder="4242 4242 4242 4242" maxLength={19} value={field.value||''} onBlur={field.onBlur} aria-invalid={Boolean(payment.formState.errors.cardNumber)} aria-describedby="payment-card-number-error" onChange={event=>field.onChange(formatCard(event.target.value))}/>}/>{error('payment-card-number-error',payment.formState.errors.cardNumber?.message)}</label>
          <div className="payment-fields">
            <label>Срок действия<Controller control={payment.control} name="expiry" render={({field})=><input inputMode="numeric" autoComplete="cc-exp" placeholder="ММ/ГГ" maxLength={5} value={field.value||''} onBlur={field.onBlur} aria-invalid={Boolean(payment.formState.errors.expiry)} aria-describedby="payment-expiry-error" onChange={event=>field.onChange(formatExpiry(event.target.value))}/>}/>{error('payment-expiry-error',payment.formState.errors.expiry?.message)}</label>
            <label>CVC<Controller control={payment.control} name="cvc" render={({field})=><input inputMode="numeric" autoComplete="cc-csc" placeholder="000" maxLength={3} value={field.value||''} onBlur={field.onBlur} aria-invalid={Boolean(payment.formState.errors.cvc)} aria-describedby="payment-cvc-error" onChange={event=>field.onChange(onlyDigits(event.target.value,3))}/>}/>{error('payment-cvc-error',payment.formState.errors.cvc?.message)}</label>
          </div>
        </div>}
        {paymentMethod==='qr'&&<figure className="payment-qr"><img width="112" height="112" src="/assets/payment-qr.png" alt="Демо QR-код для проверки оплаты"/><figcaption>Тестовый QR-код. Реальные списания отключены.</figcaption></figure>}
      </div>
      <label className="payment-test"><input type="checkbox" aria-invalid={Boolean(payment.formState.errors.decline)} aria-describedby="payment-decline-error" {...payment.register('decline')}/>Проверить отказ оплаты</label>{error('payment-decline-error',payment.formState.errors.decline?.message)}
      <button className="action" type="submit">Оплатить {money(amount)} <span className="link-arrow" aria-hidden="true">↗</span></button>
      <button className="payment-back" type="button" onClick={()=>setStep('booking')}>← К данным записи</button>
    </form>}

    {step==='success'&&booking&&<div className="payment-result" role="status"><p>Демонстрационная оплата прошла успешно. Подтверждение для {booking.email} в реальном режиме пришло бы на почту.</p><button className="action" type="button" onClick={()=>{form.reset();payment.reset();setBooking(null);setStep('booking')}}>Готово <span className="link-arrow" aria-hidden="true">↗</span></button></div>}
    {step==='declined'&&<div className="payment-result" role="alert"><p>Тестовая оплата отклонена. Данные записи сохранены; можно повторить попытку.</p><button className="action" type="button" onClick={retry}>Попробовать снова <span className="link-arrow" aria-hidden="true">↗</span></button></div>}
  </section>;
}
