module

public import EpsNetsAnalysis.Transversals.Proof19.FieldRelaxation

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Code
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

variable {I J F : Type} [Fintype I] [Field F] [Fintype F]
  {S T : Finset I} {i j : I} {a b c : I → F} {d t τ : ℕ}
  {f g : Act I} {D : (I → F) → ℝ}
  {l : Option F ↪ I} {H : J → Option F ↪ I} {e : J} {A B : Finset J}

def fill (S : Finset I) (x : S → F) : I → F :=
  fun i => if p : i ∈ S then x ⟨i,p⟩ else 0

omit [Fintype I] [Fintype F] in
theorem fill_box (S : Finset I) (x : S → F) : InBox S (fill S x) := by
  intro i v;simp [fill,v]

theorem box_average (S : Finset I) (D : (I → F) → ℝ) :
    block S D = avg (fun x => D (fill S x)) := by
  have u (a : I → F) : avg (fun x => D (mask S a + fill S x)) = avg (fun x => D (fill S x)) := by
    let b : S → F := fun i => a i.val
    refine (avg_congr (g:=fun x => D (fill S (b+x))) ?_).trans
      (permute (Equiv.addLeft b) (fun x => D (fill S x)))
    intro x
    apply congrArg D;ext i
    by_cases k : i ∈ S <;> simp [mask,fill,k,b]
  have g (x : S → F) := translation (fill_box S x) D
  calc
    _ = avg (fun x => block S (fun a => D (a+fill S x))) := by simp only [g,avg_const]
    _ = avg (fun a => avg fun x => D (mask S a+fill S x)) := switch fun x a => D (mask S a+fill S x)
    _ = _ := by simp only [u,avg_const]

theorem counted (H : J → Option F ↪ I) (τ : ℕ) (S : Finset I) :
    moment H τ (X S) =
      ((univ.filter (fun a => InBox S a ∧ Der H τ a)).card:ℝ) / (Fintype.card F:ℝ)^S.card := by
  rw [moment,eval_X,box_average,avg,Fintype.card_fun,Fintype.card_coe,Nat.cast_pow]
  simp only [density,sum_boole]
  congr 2
  refine card_bij' (fun x _ => fill S x) (fun a _ (i : S) => a i) ?_ ?_ ?_ ?_
  · intro x t
    exact mem_filter.mpr ⟨mem_univ _,fill_box S x,(mem_filter.mp t).2⟩
  · intro a t
    obtain ⟨_,h,k⟩ := mem_filter.mp t
    have m : fill S (fun i => a i) = a := by
      ext i; by_cases r : i ∈ S <;> simp [fill,r,show i ∉ S → a i = 0 from h i]
    simp [m,k]
  · intro x _;ext i;simp [fill,i.property]
  intro a t
  have h := (mem_filter.mp t).2.1
  ext i;by_cases r : i ∈ S <;> simp [fill,r,show i ∉ S → a i = 0 from h i]

end
end EpsNets3D.Transversals.Hard.Code
