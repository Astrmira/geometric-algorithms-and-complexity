module

public import EpsNetsAnalysis.Transversals.Packet.Box
public import EpsNetsAnalysis.Transversals.Packet.Iterate

@[expose] public section

namespace EpsNets3D.Transversals.Packet
noncomputable section
open scoped Classical
open Finset

open Real Prob Switch Switch.Mark

variable {A B X L M Ω Ψ : Type} {k l m n : ℕ} {a b q η δ ξ : ℝ}

variable [Fintype Ω] {D : Roll A A Ω}

namespace Letters

variable (C : Letters D)


def base (C : Letters D) := 4*C.Q*C.R

theorem r : 1 ≤ C.R := by linarith [C.scale]
theorem bigQ : 1 ≤ C.Q := by linarith [C.radix]
theorem qp : 0 < C.Q := zero_lt_one.trans_le C.bigQ
theorem rp : 0 < C.R := zero_lt_one.trans_le C.r
theorem below : C.R ≤ C.base := by
  apply le_mul_of_one_le_left C.rp.le
  linarith [C.radix]

theorem rise : 1 ≤ C.base := C.r.trans C.below

def now (E : Lens) (x : ℝ) := Lens.mk E.a (E.b-E.a*(C.Q*x)) E.c E.d

def later (E : Lens) (y : ℝ) := Lens.mk (E.a/C.Q) E.b (E.c*C.Q) (E.d-E.c*C.Q*y)

theorem now_eval (E : Lens) (x u v : ℝ) :
    (C.now E x).eval u v = E.eval (u-C.Q*x) v := by
  simp only [Lens.eval,now];ring

theorem later_eval (E : Lens) (y u v : ℝ) :
    (C.later E y).eval u v = E.eval (u/C.Q) (C.Q*(v-y)) := by
  simp only [Lens.eval,later];ring

variable {T x y : ℝ} {E : Lens}

theorem bundle (g : 1 ≤ T) :
    C.R ≤ T*C.base ∧ T ≤ T*C.base ∧
    C.R+C.R*(C.Q*T) ≤ T*C.base ∧ T+T*C.Q*C.R ≤ T*C.base := by
  have a := C.r
  have b := C.bigQ
  have h : 1 ≤ C.Q*T := one_le_mul_of_one_le_of_one_le b g
  have u := le_mul_of_one_le_right C.rp.le h
  have v := le_mul_of_one_le_right (zero_le_one.trans g)
    (one_le_mul_of_one_le_of_one_le b a)
  refine ⟨C.below.trans (le_mul_of_one_le_left (zero_le_one.trans C.rise) g),
    le_mul_of_one_le_right (zero_le_one.trans g) C.rise,?_⟩
  unfold base
  constructor <;> linarith only [a,g,u,v]

theorem now_bound (g : 1 ≤ T) (h : E.short C.R) (a : |x| ≤ T) :
    (C.now E x).short (T*C.base) := by
  obtain ⟨u,_,w,_⟩ := C.bundle g
  obtain ⟨p,l,q,b⟩ := h
  refine ⟨p.trans u,?_,q.trans u,b.trans u⟩
  apply (abs_sub ..).trans
  refine le_trans (add_le_add l ?_) w
  rw [abs_mul,abs_mul,abs_of_pos C.qp]
  exact mul_le_mul p (mul_le_mul_of_nonneg_left a C.qp.le) (mul_nonneg C.qp.le (abs_nonneg _)) C.rp.le

theorem later_bound (g : 1 ≤ T) (h : E.short T) (a : |y| ≤ C.R) :
    (C.later E y).short (T*C.base) := by
  obtain ⟨_,u,_,w⟩ := C.bundle g
  obtain ⟨p,l,q,b⟩ := h
  have b0 : 0 ≤ T := zero_le_one.trans g
  have v : |E.c*C.Q| ≤ T*C.Q := by
    rw [abs_mul,abs_of_pos C.qp]
    exact mul_le_mul_of_nonneg_right q C.qp.le
  refine ⟨?_,l.trans u,?_,?_⟩
  · change |E.a/C.Q| ≤ _
    rw [abs_div,abs_of_pos C.qp]
    exact (div_le_self (abs_nonneg _) C.bigQ).trans (p.trans u)
  · exact v.trans ((le_mul_of_one_le_right (mul_nonneg b0 C.qp.le) C.r).trans
      ((le_add_of_nonneg_left b0).trans w))
  apply (abs_sub ..).trans
  refine le_trans (add_le_add b ?_) w
  rw [abs_mul]
  exact mul_le_mul v a (abs_nonneg _) (mul_nonneg b0 C.qp.le)

theorem assemble_bound (g : 1 ≤ T) (a : |x| ≤ T) (i : A) :
    |C.X i+C.Q*x| ≤ T*C.base := by
  apply (abs_add_le ..).trans
  rw [abs_mul,abs_of_pos C.qp]
  refine le_trans (add_le_add (show |C.X i| ≤ C.R by linarith [C.height i,C.scale]) ?_)
    (C.bundle g).2.2.1
  exact (mul_le_mul_of_nonneg_left a C.qp.le).trans
    (le_mul_of_one_le_left (mul_nonneg C.qp.le (zero_le_one.trans g)) C.r)

end Letters

end
end EpsNets3D.Transversals.Packet
