
import { useNavigate } from "react-router-dom";
import {
  useForm,
  useFieldArray,
  type SubmitHandler,
} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, Plus, Trash2, UserRound } from "lucide-react";

import {
  travellersFormSchema,
  type TravellersFormData,
} from "../utils/travellerSchema";

import { useCart } from "../context/CartContext";

function TravellerCheckout() {
  const navigate = useNavigate();
  const { cart } = useCart();

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<TravellersFormData>({
    resolver: zodResolver(travellersFormSchema),
    defaultValues: {
      travellers: [
        {
          fullName: "",
          email: "",
          phone: "",
          passportNumber: "",
        },
      ],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "travellers",
  });

  const onSubmit: SubmitHandler<TravellersFormData> = (data) => {
    sessionStorage.setItem(
      "lumora-travellers",
      JSON.stringify(data.travellers)
    );

    navigate("/checkout/payment");
  };

  if (cart.length === 0) {
    return (
      <main className="details-not-found">
        <h1>Your cart is empty</h1>
        <p>Add a stay before entering traveller details.</p>
        <button onClick={() => navigate("/")}>
          Explore stays
        </button>
      </main>
    );
  }

  return (
    <main className="traveller-page">
      <header className="cart-navbar">
        <button
          onClick={() => navigate("/cart")}
          className="back-button"
        >
          <ArrowLeft size={18} /> Back to cart
        </button>

        <span className="details-brand">LUMORA</span>
      </header>

      <section className="traveller-container">
        <div className="traveller-heading">
          <span className="eyebrow dark">ALMOST THERE</span>
          <h1>Traveller <em>information.</em></h1>
          <p>Enter the details of everyone travelling with you.</p>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="traveller-form"
        >
          {fields.map((field, index) => (
            <div className="traveller-card" key={field.id}>
              <div className="traveller-card-heading">
                <div>
                  <UserRound size={20} />
                  <h2>Traveller {index + 1}</h2>
                </div>

                {fields.length > 1 && (
                  <button
                    type="button"
                    className="remove-traveller"
                    onClick={() => remove(index)}
                  >
                    <Trash2 size={16} />
                    Remove
                  </button>
                )}
              </div>

              <div className="traveller-fields">
                <div className="traveller-field">
                  <label htmlFor={`fullName-${index}`}>
                    Full name
                  </label>
                  <input
                    id={`fullName-${index}`}
                    placeholder="Enter first and last name"
                    aria-invalid={!!errors.travellers?.[index]?.fullName}
                    aria-describedby={`fullName-error-${index}`}
                    {...register(`travellers.${index}.fullName`)}
                  />
                  {errors.travellers?.[index]?.fullName && (
                    <span
                      className="field-error"
                      id={`fullName-error-${index}`}
                    >
                      {errors.travellers[index]?.fullName?.message}
                    </span>
                  )}
                </div>

                <div className="traveller-field">
                  <label htmlFor={`email-${index}`}>
                    Email address
                  </label>
                  <input
                    id={`email-${index}`}
                    type="email"
                    placeholder="Enter email address"
                    aria-invalid={!!errors.travellers?.[index]?.email}
                    aria-describedby={`email-error-${index}`}
                    {...register(`travellers.${index}.email`)}
                  />
                  {errors.travellers?.[index]?.email && (
                    <span
                      className="field-error"
                      id={`email-error-${index}`}
                    >
                      {errors.travellers[index]?.email?.message}
                    </span>
                  )}
                </div>

                <div className="traveller-field">
                  <label htmlFor={`phone-${index}`}>
                    Phone number
                  </label>
                  <input
                    id={`phone-${index}`}
                    type="tel"
                    maxLength={10}
                    placeholder="10-digit mobile number"
                    aria-invalid={!!errors.travellers?.[index]?.phone}
                    aria-describedby={`phone-error-${index}`}
                    {...register(`travellers.${index}.phone`)}
                  />
                  {errors.travellers?.[index]?.phone && (
                    <span
                      className="field-error"
                      id={`phone-error-${index}`}
                    >
                      {errors.travellers[index]?.phone?.message}
                    </span>
                  )}
                </div>

                <div className="traveller-field">
                  <label htmlFor={`passport-${index}`}>
                    Passport number
                  </label>
                  <input
                    id={`passport-${index}`}
                    placeholder="Enter passport number"
                    aria-invalid={
                      !!errors.travellers?.[index]?.passportNumber
                    }
                    aria-describedby={`passport-error-${index}`}
                    {...register(
                      `travellers.${index}.passportNumber`
                    )}
                  />
                  {errors.travellers?.[index]?.passportNumber && (
                    <span
                      className="field-error"
                      id={`passport-error-${index}`}
                    >
                      {errors.travellers[index]?.passportNumber?.message}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}

          {fields.length < 6 && (
            <button
              type="button"
              className="add-traveller-button"
              onClick={() =>
                append({
                  fullName: "",
                  email: "",
                  phone: "",
                  passportNumber: "",
                })
              }
            >
              <Plus size={17} />
              Add another traveller
            </button>
          )}

          <button type="submit" className="traveller-submit-button">
            Continue to payment
          </button>
        </form>
      </section>
    </main>
  );
}

export default TravellerCheckout;
