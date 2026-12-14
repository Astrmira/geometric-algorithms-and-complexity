module

public import EpsNetsAnalysis.Transversals.Exchange.Beam
public import EpsNetsAnalysis.Transversals.Exchange.Tails

@[expose] public section

namespace EpsNets3D.Transversals.Exchange
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology Switch Switch.Mark Prob
variable {m n H k q r a b l d : ℕ} {p t u v : ℝ}

abbrev Sets (H : ℕ) := Finset (Fin H) × Finset (Fin H)

def choices (H : ℕ) : Finset (Sets H) :=
  (univ : Finset (Fin H)).powerset ×ˢ (univ : Finset (Fin H)).powerset

theorem choose_all (z : Sets H) : z ∈ choices H := by simp [choices]

theorem num_choices (H : ℕ) : ((choices H).card:ℝ) ≤ exp (2*H) := by
  rw [choices,card_product,card_powerset,card_univ,Fintype.card_fin]
  push_cast
  have e : (2:ℝ)^H ≤ exp H := by
    have l := pow_le_pow_left₀ (by norm_num : (0:ℝ)≤2)
      (show (2:ℝ) ≤ exp 1 by linarith [add_one_le_exp 1]) H
    simpa [←exp_nat_mul] using l
  rw [two_mul,exp_add]
  exact mul_le_mul e e (by positivity) (exp_pos _).le

theorem pair_union {Ω : Type} [Fintype Ω] (P : Law Ω) (f : Sets H → Ω → Prop)
    (R : Ω → Prop) (r : ∀ x,R x → ∃ z, f z x)
    (v : ∀ z,P.pr (f z) ≤ exp t) : P.pr R ≤ exp (2*H+t) := by
  rw [exp_add]
  refine le_trans (pr_many P (choices H) f (fun z _ => v z) ?_)
    (mul_le_mul_of_nonneg_right (num_choices _) (exp_pos _).le)
  intro x h
  obtain ⟨z,u⟩ := r x h
  exact ⟨z,choose_all z,u⟩

theorem when_true {Ω : Type} [Fintype Ω] {P : Law Ω} {g f : Ω → Prop} {h : Prop}
    (z : ∀ x, g x → h ∧ f x) (w : h → P.pr f ≤ exp u) :
    P.pr g ≤ exp u := by
  by_cases e : h
  · exact (P.pr_mono (fun x t => (z x t).2)).trans (w e)
  have a : P.pr g ≤ P.pr (fun _ => False) := P.pr_mono (fun x t => e (z x t).1)
  exact a.trans (by simp [Law.pr,(exp_pos u).le])

def cellsAt (Z : Sets H) (b : Fin n) : Finset (Layer H n) :=
  (Z.1 ×ˢ Z.2).image (fun x => (x.1,b,x.2))

theorem cells_count (Z : Sets H) (b : Fin n) : (cellsAt Z b).card = Z.1.card*Z.2.card := by
  rw [cellsAt,card_image_of_injective,card_product]
  exact fun i j h => Prod.ext (congrArg (fun v : Layer H n => v.1) h) (congrArg (fun v => v.2.2) h)

def density (H : ℕ) : ℝ := 64/H

theorem density_ok (h : 64 ≤ H) : 0 ≤ density H ∧ density H ≤ 1 :=
  ⟨by unfold density;positivity,div_le_one_of_le₀ (by exact_mod_cast h) (by positivity)⟩

def bits (h : 64 ≤ H) := bern _ (density_ok h)

theorem rich_prob (h : 64 ≤ H) (b : Fin n) :
    (product (fun _ : Layer H n => bits h)).pr
      (fun x => ¬rich x b) ≤ exp (-2*H) := by
  let badAt := fun Z : Sets H => fun x : Layer H n → Bool =>
    (many H Z.1 ∧ many H Z.2) ∧ ∀ i ∈ cellsAt Z b, x i = false
  rw [show -2*(H:ℝ) = 2*H+(-4*H) by ring]
  apply pair_union _ badAt
  · intro x e
    unfold rich at e
    push Not at e
    obtain ⟨U,V,u,v,a⟩ := e
    refine ⟨(U,V),⟨u,v⟩,?_⟩
    intro i m
    obtain ⟨⟨j,l⟩,g,rfl⟩ := mem_image.mp m
    obtain ⟨g,q⟩ := mem_product.mp g
    simpa using a j g l q
  intro Z
  apply when_true (g:=badAt Z) (f:=fun x : Layer H n → Bool => ∀ i ∈ cellsAt Z b, x i=false)
    (h:=many H Z.1 ∧ many H Z.2) (fun _ w => w)
  rintro ⟨a,u⟩
  apply (clear_ub (density_ok h) _).trans
  rw [exp_le_exp,cells_count,density,←mul_div_assoc,div_le_iff₀ (by
    exact_mod_cast (show 0 < H by omega))]
  have f : (H:ℝ) ≤ 4*Z.1.card := by unfold many at a;exact_mod_cast a
  have g : (H:ℝ) ≤ 4*Z.2.card := by unfold many at u;exact_mod_cast u
  push_cast
  linarith only [mul_le_mul f g (by positivity) (by positivity)]

end
end EpsNets3D.Transversals.Exchange
