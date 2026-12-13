module

public import EpsNetsAnalysis.Transversals.Parity.Seeds
public import Mathlib.Analysis.Convex.Combination
public import Mathlib.Data.Fintype.Pi

@[expose] public section

namespace EpsNets3D.Transversals.Parity
noncomputable section
open scoped Classical
open Finset

variable {I E : Type} {H : Hyper I E} {s R : ℕ} {A B J : Finset I} {F G : Finset E}
variable {K : Finset I} {b u : E → Bit} {x : I → Bit} {z : E → ℝ}

abbrev Space (I E : Type) := (I → ℝ) × (E → ℝ)

def paint (J : Finset I) (x : I → Bit) (i : I) : ℝ :=
  if i ∈ J then val (x i) else 1/2

def Extends (H : Hyper I E) (J : Finset I) (G : Finset E)
    (b u : E → Bit) (x y : I → Bit) :=
  (∀ i ∈ J, y i = x i) ∧ ∀ e ∈ G, code H b y e = u e

variable [Fintype I]

def solutions (H : Hyper I E) (J : Finset I) (G : Finset E)
    (b u : E → Bit) (x : I → Bit) :=
  univ.filter (Extends H J G b u x)

theorem Solvable.nonempty (h : Solvable H J G) (b u : E → Bit) (x : I → Bit) :
    (solutions H J G b u x).Nonempty := by
  obtain ⟨y,a,c⟩ := h.extend b u x ∅ (by simp)
  exact ⟨y,mem_filter.mpr ⟨mem_univ _,fun i hi => c i (Or.inr (Or.inl hi)),a⟩⟩

omit [Fintype I] in
theorem Solvable.flip (h : Solvable H J G) {i : I} (n : i ∉ J) :
    ∃ v : I → Bit, v i = 1 ∧ (∀ j ∈ J, v j = 0) ∧ ∀ e ∈ G, parity H v e = 0 := by
  let c j : Bit := if j = i then 1 else 0
  obtain ⟨v,a,b⟩ := h.extend 0 0 c {i} (by simp)
  exact ⟨v,(b i (Or.inr (Or.inr (mem_singleton_self _)))).trans (by simp [c]),
    fun j hj => (b j (Or.inr (Or.inl hj))).trans (show c j = 0 from ite_eq_right (show j ≠ i from fun e => n (e ▸ hj))),
    fun e he => by simpa [code] using a e he⟩

theorem Solvable.balance (h : Solvable H J G) (b u : E → Bit) (x : I → Bit)
    {i : I} (n : i ∉ J) : (∑ y ∈ solutions H J G b u x, val (y i)) =
      ((solutions H J G b u x).card:ℝ) * (1/2) := by
  let S := solutions H J G b u x
  obtain ⟨v,one,keep,zero⟩ := h.flip n
  have ok (y) (hy : y ∈ S) : y+v ∈ S := by
    obtain ⟨_,a,c⟩ := mem_filter.mp hy
    refine mem_filter.mpr ⟨mem_univ _,?_,?_⟩
    · intro j hj
      rw [Pi.add_apply,keep _ hj,add_zero,a j hj]
    intro e he
    have eq : parity H (y+v) e = parity H y e + parity H v e := by simp [parity,sum_add_distrib]
    rw [code,eq,zero e he,add_zero]
    exact c e he
  have twice (y : I → Bit) : y+v+v = y := by
    funext j
    simp only [Pi.add_apply,add_assoc,CharTwo.add_self_eq_zero,add_zero]
  have eq : (∑ y ∈ S, (1-val (y i))) = ∑ y ∈ S, val (y i) := by
    refine sum_bij' (fun y _ => y+v) (fun y _ => y+v) ok ok
      (fun y _ => twice y) (fun y _ => twice y) ?_
    intro y _
    rw [Pi.add_apply,one,val_add_one]
  rw [sum_sub_distrib,sum_const,nsmul_eq_mul,mul_one] at eq
  linarith

theorem Solvable.mix (h : Solvable H J G) (sub : J ⊆ K)
    {C : Set (Space I E)} (cv : Convex ℝ C)
    (all : ∀ y, Extends H J G b u x y → (paint K y,z) ∈ C) :
    (paint J x,z) ∈ C := by
  let S := solutions H J G b u x
  have pos : (0:ℝ) < S.card := by exact_mod_cast card_pos.mpr (h.nonempty b u x)
  have norm : (∑ _ ∈ S, (S.card:ℝ)⁻¹) = 1 := by
    rw [sum_const,nsmul_eq_mul,mul_inv_cancel₀ pos.ne']
  have sum (i) : (∑ y ∈ S, paint K y i) = S.card * paint J x i := by
    by_cases a : i ∈ J
    · have eq (y) (hy : y ∈ S) : paint K y i = paint J x i := by
        simp only [paint,ite_eq_left (sub a),ite_eq_left a,(mem_filter.mp hy).2.1 i a]
      rw [sum_congr rfl eq,sum_const,nsmul_eq_mul]
    by_cases t : i ∈ K
    · simp only [paint,ite_eq_left t,ite_eq_right a]
      exact h.balance b u x a
    simp only [paint,ite_eq_right t,ite_eq_right a,sum_const,nsmul_eq_mul]
  have e : (∑ y ∈ S, (S.card:ℝ)⁻¹ • (paint K y,z)) = (paint J x,z) := by
    apply Prod.ext
    · funext i
      rw [Prod.fst_sum]
      change (∑ y ∈ S, (S.card:ℝ)⁻¹ • paint K y) i = paint J x i
      rw [Finset.sum_apply i S (fun y => (S.card:ℝ)⁻¹ • paint K y)]
      change (∑ y ∈ S, (S.card:ℝ)⁻¹ * paint K y i) = paint J x i
      rw [← mul_sum,sum,inv_mul_cancel_left₀ pos.ne']
    rw [Prod.snd_sum]
    change (∑ _ ∈ S, (S.card:ℝ)⁻¹ • z) = z
    rw [← sum_smul,norm,one_smul]
  rw [←e]
  exact cv.sum_mem (fun _ _ => by positivity) norm fun y hy => all _ (mem_filter.mp hy).2

end
end EpsNets3D.Transversals.Parity
