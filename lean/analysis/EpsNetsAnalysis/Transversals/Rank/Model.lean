module

public import EpsNetsAnalysis.Transversals.Rank.Cube

@[expose] public section

namespace EpsNets3D.Transversals.Rank
noncomputable section
open scoped Classical
open Finset

open Nav
variable {I J U : Type} {d k l t m B n : ℕ} {a b : ℝ}
  {S T V : Finset I} {i : I} {j : J}

variable {f g : Act I} {E : Exp I}

def lit (i : I) : Act I := 1-bit i
def miss (S : Finset I) : Act I := ∏ i ∈ S,lit i
def line (S : Finset I) : Act I := ∑ i ∈ S,bit i
def demand (S : Finset I) : Act I := line S - 1
def budget (I : Type) (k : ℕ) : Act I := (fun _ => (k:ℝ))-cost

theorem lit_apply (i : I) (T : Finset I) : lit i T = if i ∈ T then 0 else 1 := by
  simp [lit];split <;> simp

theorem line_apply (S T : Finset I) : line S T = ((S ∩ T).card:ℝ) := by
  simp [line]

theorem miss_apply (S T : Finset I) : miss S T = if Disjoint S T then 1 else 0 := by
  have a : miss S T = ∏ i ∈ S, lit i T := map_prod
    (Pi.evalRingHom (fun _ : Finset I => ℝ) T) lit S
  rw [a]
  split
  next s =>
    apply prod_eq_one
    intro i v
    rw [lit_apply,ite_eq_right (disjoint_left.mp s v)]
  next s =>
    obtain ⟨i,u,v⟩ := not_disjoint_iff.mp s
    exact prod_eq_zero u (by rw [lit_apply,ite_eq_left v])

theorem miss_idem (S : Finset I) : miss S ^ 2 = miss S := by
  ext T
  simp only [Pi.pow_apply,miss_apply]
  split <;> norm_num

theorem demand_apply (S T : Finset I) : demand S T = ((S ∩ T).card:ℝ)-1 := by
  simp [demand,line_apply]

theorem budget_apply (k : ℕ) (T : Finset I) :
    budget I k T = (k:ℝ)-T.card := rfl

theorem Low.lit (i : I) : Low 1 (Rank.lit i) := (Low.one 1).sub (.bit i)
theorem Low.miss (S : Finset I) : Low S.card (Rank.miss S) := .prod fun i _ => .lit i
theorem Low.line (S : Finset I) : Low 1 (Rank.line S) := .sum fun i _ => .bit i
theorem Low.demand (S : Finset I) : Low 1 (Rank.demand S) := (Low.line S).sub (.one 1)
theorem Low.budget [Fintype I] (k : ℕ) : Low 1 (Rank.budget I k) :=
  (Low.const _ _).sub .cost

def Local (E : Exp I) (t : ℕ) (g : Act I) :=
  ∀ {f : Act I} {d : ℕ},Low d f → d < t → 0 ≤ E (g*f^2)

def Clause (E : Exp I) (t : ℕ) (S : Finset I) :=
  ∀ {f : Act I} {d : ℕ},Low d f → d+S.card ≤ 2*t → E (miss S*f) = 0

structure State (E : Exp I) (t : ℕ) : Prop where
  unit : E 1=1
  psd : ∀ {f : Act I},Low t f → 0 ≤ E (f^2)

variable [Fintype I] {R : I → J → Prop} {c : Bool}

def req (R : I → J → Prop) (j : J) : Finset I := univ.filter fun i => R i j

@[simp] theorem mem_req : i ∈ req R j ↔ R i j := by simp [req]

/-- 未加入预算的优化模型。c=true 时还要求截断范围内所有子句等式。 -/
structure Relax (R : I → J → Prop) (t : ℕ) (c : Bool) (E : Exp I) : Prop
    extends State E t where
  cover : ∀ j,Local E t (demand (req R j))
  box : ∀ i,Local E t (bit i) ∧ Local E t (lit i)
  clauses : c=true → ∀ j,Clause E t (req R j)

def WithBudget (R : I → J → Prop) (t B : ℕ) (c : Bool) (E : Exp I) :=
  Relax R t c E ∧ Local E t (budget I B)

def Exact (R : I → J → Prop) (t : ℕ) (c : Bool) :=
  ∀ E, Relax R t c E → (opt R : ℝ) ≤ E cost

def level (R : I → J → Prop) (c : Bool) :=
  sInf {t : ℕ | 1 ≤ t ∧ Exact R t c}

theorem misses : ¬Cover R S ↔ ∃ j,Disjoint (req R j) S := by
  simp only [Cover,not_forall,not_exists,not_and,disjoint_right,mem_req]

end
end EpsNets3D.Transversals.Rank
