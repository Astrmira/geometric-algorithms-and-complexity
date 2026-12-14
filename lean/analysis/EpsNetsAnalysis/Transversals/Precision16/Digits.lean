module

public import EpsNetsAnalysis.Transversals.Fusion16.Place

@[expose] public section

namespace EpsNets3D.Transversals.Precision16
noncomputable section
open scoped Classical
open Finset

open Real Nav Embedding16 Fusion16
variable {V Y : Type} {d D h n k : ℕ} {H x y z : ℝ} {R S : V → V → Prop}

/-- 把站点编号分散在各个坐标的低位。模 h 读回每个数字，与整数部分的正负无关。 -/
def encodeInt (a : Fin h) (x : ℝ) : ℤ := h * ⌊(h:ℝ)^150*x⌋ + (a.val:ℤ)

theorem remainder (a : Fin h) (x : ℝ) : encodeInt a x % h = a.val := by
  rw [encodeInt,Int.add_emod,Int.mul_emod_right,zero_add,Int.emod_emod,
      Int.emod_eq_of_lt (by positivity) (by exact_mod_cast a.isLt)]

theorem same_digit {a b : Fin h} (p : (encodeInt a x:ℝ) = encodeInt b y) : a=b := by
  have e : encodeInt a x = encodeInt b y := Int.cast_injective p
  apply Fin.ext
  exact Int.ofNat_inj.mp ((remainder a x).symm.trans (by rw [e,remainder]))

theorem near (a : Fin h) (x : ℝ) :
    budget h 1 ((encodeInt a x:ℝ) - (h:ℝ)^151*x) := by
  have p : (a.val:ℝ) < h := by exact_mod_cast a.isLt
  let z := (h:ℝ)^150*x
  have b := mul_le_mul_of_nonneg_left (Int.floor_le z) (Nat.cast_nonneg (α:=ℝ) h)
  have c := mul_le_mul_of_nonneg_left (Int.lt_floor_add_one z).le (Nat.cast_nonneg (α:=ℝ) h)
  rw [budget,encodeInt,Int.cast_add,Int.cast_mul,Int.cast_natCast,Int.cast_natCast,
    pow_one,pow_succ (h:ℝ) 150,abs_le]
  dsimp only [z] at b c
  constructor <;> linarith only [p,b,c,Nat.cast_nonneg (α:=ℝ) a.val]

def code (a : Y → Fin h) (x : Y → ℝ) : Y → ℝ := fun j => encodeInt (a j) (x j)

theorem distinct (e : V ↪ (Y → Fin h)) (P : V → Y → ℝ) :
    Function.Injective (fun i => code (e i) (P i)) := by
  intro i j p
  exact e.injective (funext fun k => same_digit (congrFun p k))

theorem residual (a : Y → Fin h) (x : Y → ℝ) :
    small h 1 (code a x - (h:ℝ)^151 • x) := fun _ => near _ _

theorem height (a : Y → Fin h) (p : 2 ≤ (h:ℝ)) {x : Y → ℝ} (g : small h 132 x) :
    small h 284 (code a x) := by
  have t := (residual a x).plus (g.scale (power_budget (by linarith) 151)) p
  rw [sub_add_cancel] at t
  exact t

variable [Fintype V] [Fintype Y]

theorem tags (s : Fintype.card V ≤ h^(Fintype.card Y)) :
    Nonempty (V ↪ (Y → Fin h)) := by
  apply Function.Embedding.nonempty_of_card_le
  rwa [Fintype.card_fun,Fintype.card_fin]

end
end EpsNets3D.Transversals.Precision16
