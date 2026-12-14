module

public import EpsNetsAnalysis.Transversals.Mix.Dense
public import EpsNetsAnalysis.Transversals.Wire.Oval

@[expose] public section

namespace EpsNets3D.Transversals.Packet
noncomputable section
open scoped Classical
open Finset

open Real Prob Switch Switch.Mark

variable {A B X L M Ω Ψ : Type} {k l m n : ℕ} {a b q η δ ξ : ℝ}


/-- 每个字有自己的标号。路径只允许经过未选中的标号。 -/
def clear (c : L → Bool) (S : Finset L) := ∀ i ∈ S, c i=false

structure Sheet (X L : Type) where
  hit : X → X → Finset L
  flow : (L → Bool) → (X → ℕ) → X → ℕ
  route : ∀ c s y, ∃ x, clear c (hit x y) ∧ flow c s y ≤ s x + (hit x y).card
  live : ∀ c x, ∃ y, clear c (hit x y)

def Sheet.bound (G : Sheet X L) (k : ℕ) := ∀ x y, (G.hit x y).card ≤ k

def tint (c : A → Bool) (x : A) := if c x then red else green

theorem tint_clear (c : A → Bool) (S : Finset A) : Clear (tint c) S ↔ clear c S := by
  simp [Clear,clear,tint]

def digit [Fintype A] (G : Chip A) : Sheet A A where
  hit := G.hit
  flow c := G.flow (tint c)
  route c s y := by
    obtain ⟨x,u,v⟩ := G.route (tint c) s y
    exact ⟨x,(tint_clear c _).mp u,v.trans (Nat.add_le_add_left
      (card_le_card (filter_subset ..)) _)⟩
  live c x := by
    obtain ⟨y,u,_⟩ := G.best_attained (tint c) x
    exact ⟨y,(tint_clear c _).mp u⟩

variable [Fintype X] [Fintype L] [Fintype A] [Fintype Ω]

def funds (s : X → ℕ) := ∑ x,(s x:ℝ)
def profit (G : Sheet X L) (c : L → Bool) (s : X → ℕ) :=
  funds (G.flow c s) - funds s

def demand (a b : ℝ) (c : L → Bool) :=
  ∑ i, (a - if c i then b else 0)

def risk (η a b : ℝ) (G : Sheet X L) (c : L → Bool) (s : X → ℕ) :=
  η*(demand a b c - profit G c s)

structure Roll (X L Ω : Type) [Fintype Ω] where
  law : Law Ω
  sheet : Ω → Sheet X L

def Roll.safe (G : Roll X L Ω) (η a b : ℝ) :=
  ∀ c s,G.law.avg (fun z => exp (risk η a b (G.sheet z) c s)) ≤ 1

theorem profit_digit (G : Chip A) (c : A → Bool) (s : A → ℕ) :
    G.earned (tint c) s ≤ profit (digit G) c s := by
  have h (i) : (if tint c i=green then G.plus (tint c) s i else 0) ≤ G.plus (tint c) s i := by
    split
    · exact le_rfl
    exact G.nonneg ..
  apply (sum_le_sum (s:=univ) fun i _ => h i).trans_eq
  simp only [Chip.plus,sum_sub_distrib,profit,funds,digit]
  rw [Equiv.sum_comp G.move (fun j => (G.flow (tint c) s j:ℝ))]

theorem demand_explicit (a b : ℝ) (c : L → Bool) :
    demand a b c = (Fintype.card L:ℝ)*a - (univ.filter (fun i => c i)).card*b := by
  simp [demand,sum_sub_distrib,←sum_filter]

omit [Fintype A] in
theorem all_true (c : A → Bool) : holds (tint c) = fun _ => true := by
  ext i
  cases h : c i <;> simp [holds,tint,h]

end
end EpsNets3D.Transversals.Packet
