module

public import EpsNetsAnalysis.Transversals.Proof19.CubeBasis

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Code
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

variable {I J F : Type} [Fintype I] [Field F] [Fintype F]
  {S T : Finset I} {i j : I} {a b c : I → F} {d t τ : ℕ}
  {f g : Act I} {D : (I → F) → ℝ}

def avg {A : Type} [Fintype A] (f : A → ℝ) : ℝ := (∑ a, f a)/Fintype.card A

section
variable {A B : Type} [Fintype A] [Fintype B]

theorem avg_congr {f g : A → ℝ} (h : ∀ a, f a = g a) : avg f = avg g :=
  congrArg avg (funext h)

@[simp] theorem avg_const [Nonempty A] (x : ℝ) : avg (fun _ : A => x) = x := by
  simp only [avg,sum_const,card_univ,nsmul_eq_mul]
  exact mul_div_cancel_left₀ x (by exact_mod_cast (Fintype.card_pos (α:=A)).ne')

theorem switch (f : A → B → ℝ) :
    avg (fun a => avg (f a)) = avg (fun b => avg fun a => f a b) := by
  simp only [avg,←sum_div]
  rw [sum_comm];ring

theorem permute (e : Equiv.Perm A) (f : A → ℝ) : avg (fun a => f (e a)) = avg f := by
  rw [avg,Equiv.sum_comp e]; rfl

theorem avg_sum (f : A → B → ℝ) :
    avg (fun a => ∑ b, f a b) = ∑ b, avg (fun a => f a b) := by
  simp only [avg,←sum_div];rw [sum_comm]

theorem avg_mul (f : A → ℝ) (c : ℝ) :
    avg (fun a => f a * c) = avg f * c := by
  simp only [avg,←sum_mul];ring
end

def mask (S : Finset I) (a : I → F) : I → F := fun i => if i ∈ S then a i else 0
def InBox (S : Finset I) (a : I → F) := ∀ i, i ∉ S → a i = 0

def block (S : Finset I) (D : (I → F) → ℝ) := avg fun a => D (mask S a)

omit [Fintype I] [Fintype F] in
theorem in_mask (S : Finset I) (a : I → F) : InBox S (mask S a) := by
  intro i h;simp [mask,h]

theorem translation (h : InBox S b) (D : (I → F) → ℝ) :
    block S (fun a => D (a+b)) = block S D := by
  unfold block
  refine (avg_congr (g:=fun a => D (mask S (a+b))) ?_).trans
    (permute (Equiv.addRight b) (fun a => D (mask S a)))
  intro a
  apply congrArg D;ext i
  by_cases t : i ∈ S <;> simp [mask,t,show i ∉ S → b i = 0 from h i]

theorem reflection (S : Finset I) (D : (I → F) → ℝ) :
    block S (fun a => D (-a)) = block S D := by
  unfold block
  refine (avg_congr (g:=fun a => D (mask S (-a))) ?_).trans
    (permute (Equiv.neg _) (fun a => D (mask S a)))
  intro a
  apply congrArg D;ext i
  by_cases t : i ∈ S <;> simp [mask,t]

end
end EpsNets3D.Transversals.Hard.Code
