module

public import EpsNetsAnalysis.Transversals.LiftFive.Sextet
public import EpsNetsAnalysis.Transversals.LiftFive.Support
public import EpsNetsAnalysis.Transversals.WordPlane.Existence

@[expose] public section

namespace EpsNets3D.Transversals.LiftFive
noncomputable section
open scoped Classical
open Finset

open WordPlane Matrix
variable {I J : Type} {K : Subfield ℝ} {X Y : I → ℝ} {t δ : ℝ} {k : ℕ}


variable [Fintype I] {s : Finset I} {P : I → V}

omit [Fintype I] in
theorem shift_line {c : ℝ} (l : CommonLine X Y s) :
    CommonLine (fun i => c+X i) Y s := by
  obtain ⟨a,b,h⟩ := l
  exact ⟨a,b-a*c,fun i => by rw [h];ring_nf⟩

/-- 原平面中的共线集及其在五维齐次坐标中的实现。 -/
structure Frame (X Y : I → ℝ) (P : I → V) (k : ℕ) (δ : ℝ) : Prop extends Cloud X Y k δ where
  many : k < Fintype.card I
  large : 6 ≤ k
  unit : ∀ i,P i 0=1
  parab : ∀ i,P i 2=(P i 1)^2
  distinct : Function.Injective (fun i => P i 1)
  support : ∀ s,CommonLine X Y s → ∃ v : V,v 5=1 ∧ Contact P s v
  det : ∀ f : Fin 6 → I,Function.Injective f → turn X Y (f 0) (f 1) (f 2) ≠ 0 →
    (Matrix.of fun j => P (f j)).det ≠ 0

theorem surplus [Nonempty I] (c : Cloud X Y k δ) (m : 2 ≤ k) (e : δ ≤ 1/2) :
    k < Fintype.card I := by
  let i : I := Classical.arbitrary I
  obtain ⟨s,_,n,_⟩ := c.cover i
  have h := (show k ≤ Fintype.card I from n ▸ card_le_univ s)
  let u := (univ : Finset I).erase i
  have o : u.card+1=Fintype.card I := by
    rw [← card_univ]
    exact card_erase_add_one (mem_univ i)
  have g : DHJ.size I ≤ 2 * (u.card:ℝ) := by
    unfold DHJ.size
    exact_mod_cast (show Fintype.card I ≤ 2 * u.card by omega)
  obtain ⟨t,a,b,_⟩ := c.force u
    (by nlinarith only [mul_le_mul_of_nonneg_right e (DHJ.size_pos I).le,g])
  have z := card_le_card a
  omega

theorem frame (m : 6 ≤ k) (p : 0 < δ) (e : δ ≤ 1/2) :
    ∃ (I : Type) (_ : Fintype I) (_ : Nonempty I) (X Y : I → ℝ) (P : I → V),Frame X Y P k δ := by
  obtain ⟨I,g,n,X,Y,h⟩ := WordPlane.plane (k:=k) (by omega) p (by linarith)
  obtain ⟨L,c,_,a,b,f⟩ := Radicals.translate h.inj Y
  obtain ⟨t,u,v,w⟩ := supports (fun i => c+X i) Y L
  have q : Function.Injective (fun i => c+X i) := fun i j z => h.inj (add_left_cancel z)
  refine ⟨I,g,n,X,Y,fun i => lift t (c+X i) (Y i),h,surplus h (by omega) e,m,?_,?_,?_,
    fun s l => w s (shift_line l),?_⟩
  · intro i
    simp [lift,base,slope]
  · intro i
    simp [lift,base,slope]
  · simpa [lift,base,slope] using q
  intro l d z
  refine six q a b f u v.ne' d ?_
  simpa [turn] using z

end
end EpsNets3D.Transversals.LiftFive
