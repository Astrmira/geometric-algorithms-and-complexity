module

public import EpsNetsAnalysis.Transversals.DHJ.Cut

@[expose] public section

namespace EpsNets3D.Transversals.DHJ
noncomputable section
open scoped Classical
open Finset

variable {A B I J K L M P T X Y : Type}

open Prob
variable {δ ε θ u v : ℝ}


def Vacant (A : Type) (δ : ℝ) : Pool A :=
  fun I f => ∃ S : (I → A) → Prop,Free S ∧ f=fun x => flag (S x)-δ

theorem shut (A : Type) (δ : ℝ) : Closed (Vacant A δ) := by
  rintro I J _ ⟨S,h,rfl⟩ E
  exact ⟨S ∘ E.read,h.sub E,rfl⟩

theorem under (A : Type) (d : 0 ≤ δ) : Capped (Vacant A δ) := by
  rintro _ _ ⟨S,h,rfl⟩ x
  exact (sub_le_self _ d).trans (flag_le _)

variable [Fintype A] [Nonempty A]

theorem shift (h : Sharp (Vacant A 0) δ) : Little (Vacant A δ) := by
  intro r p
  obtain ⟨I,i,t⟩ := h.2 (δ+r) (by linarith)
  refine ⟨I,i,?_⟩
  rintro _ ⟨S,m,rfl⟩
  have v := t _ ⟨S,m,rfl⟩
  simp only [av,Law.avg_sub,Law.avg_const,sub_zero] at v ⊢
  linarith only [v]

omit [Fintype A] in
theorem inactive_eq (x : I → Option A) :
    ¬Active x ↔ x ∈ Set.range (fun y : I → A => some ∘ y) := by
  constructor
  · intro h
    let a := Classical.arbitrary A
    refine ⟨fill a x,?_⟩
    funext i
    simp only [fill,Function.comp_apply]
    rcases e : x i with _|b
    · exact False.elim (h ⟨i,e⟩)
    rfl
  rintro ⟨y,rfl⟩ ⟨i,h⟩
  change some (y i)=none at h
  contradiction

theorem inactive [Fintype I] :
    den (fun x : I → Option A => ¬Active x) =
      (size A/(size A+1))^Fintype.card I := by
  let u (y : I → A) := some ∘ y
  have m : Function.Injective u := by
    intro x y h
    exact funext fun i => Option.some.inj (congrFun h i)
  have e : univ.filter (fun x : I → Option A => ¬Active x)=univ.image u := by
    ext x;simp [inactive_eq,Set.mem_range,u]
  rw [den_eq]
  have t : (univ.filter (fun x : I → Option A => ¬Active x)).card=Fintype.card (I → A) := by
    rw [e,card_image_of_injective _ m,card_univ]
  convert_to ((Fintype.card (I → A)):ℝ)/size (I → Option A) = _
  · congr 2
    convert! t using 2;ext;simp
  simp [size,div_pow]

theorem ratio_lt (A : Type) [Fintype A] : size A/(size A+1) < 1 := by
  have a : 0 ≤ size A := Nat.cast_nonneg _
  exact (div_lt_one (by positivity)).mpr (by linarith)

theorem dilute (A : Type) [Fintype A] [Nonempty A] (p : 0 < ε) (I : Type) [Fintype I] :
    ∃ (J : Type) (_ : Fintype J),
      den (fun x : I ⊕ J → Option A => ¬Active x) < ε := by
  obtain ⟨n,t⟩ := exists_pow_lt_of_lt_one p (ratio_lt A)
  refine ⟨Fin n,inferInstance,?_⟩
  apply lt_of_eq_of_lt ((av_unique _).trans (inactive (I:=I ⊕ Fin n) (A:=A)))
  rw [Fintype.card_sum,Fintype.card_fin]
  exact lt_of_le_of_lt (pow_le_pow_of_le_one (by unfold size;positivity)
    (ratio_lt A).le (Nat.le_add_left n _)) t

end
end EpsNets3D.Transversals.DHJ
