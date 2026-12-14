module

public import EpsNetsAnalysis.Transversals.Transfer16.Signs

@[expose] public section

namespace EpsNets3D.Transversals.Transfer16
noncomputable section
open scoped Classical
open Finset

open Nav Fusion16
variable {I J G A B : Type} {R : I → J → Prop} {g b d : ℕ}

open Embedding16 Polar16
variable {H : ℝ} [Fintype A]

variable [Fintype B] (T : Matrix R A H) (W : Separation G B)

def vector : Item I G J → Axis A B → ℝ := Sum.elim (left T) (fun p => right T W p.1 p.2)

theorem relation (i j : Item I G J) :
    0 < margin (vector T W i) (vector T W j) ↔ copy R G i j := by
  rcases i with i|⟨k,j'⟩ <;> rcases j with j|⟨l,f⟩
  · exact iff_of_true (ll T B i j) trivial
  · exact lr T W i l f
  · exact iff_of_false (rl T W k j' j).not_gt id
  · exact rr T W k l j' f

theorem diagonal (R : I → J → Prop) (i : Item I G J) : copy R G i i := by
  rcases i with i|⟨k,j⟩
  · trivial
  · exact rfl

theorem different : Function.Injective (vector T W) := by
  intro i j h
  have both : copy R G i j ∧ copy R G j i := by
    rw [←relation T W,←relation T W,h]
    exact ⟨(relation T W _ _).mpr (diagonal ..),(relation T W _ _).mpr (diagonal ..)⟩
  rcases i with i|⟨k,j'⟩ <;> rcases j with j|⟨l,f⟩
  · exact congrArg Sum.inl (T.fi (funext (fun a => congrFun h (.inl (.inl a)))))
  · exact False.elim both.2
  · exact False.elim both.1
  have g : k=l := both.1
  have w : 0 < H := by linarith [T.bound]
  have v : j'=f := T.li (funext fun a => mul_left_cancel₀ (show H^6 ≠ 0 by positivity)
    (show H^6 * T.last j' a = H^6 * T.last f a from congrFun h (.inl (.inl a))))
  rw [g,v]

theorem bounded (W : Book G B) (v : Item I G J) (a : Axis A B) :
    ∃ z : ℤ,vector T W.toSeparation v a=z ∧ |vector T W.toSeparation v a| ≤ H^9 := by
  have p : 1 ≤ H := by linarith [T.bound]
  have l : 0 ≤ H := zero_le_one.trans p
  obtain ⟨n,h⟩ := T.whole
  rcases v with i|⟨k,j⟩ <;> rcases a with (a|u)|b
  · obtain ⟨z,e⟩ := T.fz i a
    exact ⟨z,e,(T.fh i a).mono p (by decide)⟩
  · exact ⟨n^3,by change H^3 = _; rw [h];push_cast; rfl,(power_budget l 3).mono p (by decide)⟩
  · exact ⟨0,by change (0:ℝ) = _;simp,zero_budget l 9⟩
  · obtain ⟨z,e⟩ := T.lz j a
    exact ⟨n^6*z,by change H^6*T.last j a = _; rw [e,h];push_cast; rfl,
      ((power_budget l 6).mul (T.lh j a)).mono p (by decide)⟩
  · exact ⟨0,by change (0:ℝ) = _;simp,zero_budget l 9⟩
  change ∃ z : ℤ,H^9 * W.z k b=z ∧ |H^9 * W.z k b| ≤ H^9
  rcases W.one k b with e|e
  · rw [e,mul_one]
    exact ⟨n^9,by rw [h];push_cast; rfl,power_budget l 9⟩
  rw [e,mul_neg_one]
  exact ⟨-(n^9),by rw [h];push_cast; rfl,(power_budget l 9).neg⟩

variable [Fintype I] [Fintype J] [Nonempty J]

/-- 复制查询保持整数和分数最优值，维数和整坐标界均显式给出。 -/
theorem transfer (p : Solvable R) (l : opt R ≤ g) (a : 1 ≤ b) (n : g ≤ 4^b)
    (s : Fintype.card A + 1 + 16*b ≤ d) (T : Matrix R A H) :
    ∃ P : Item I (Fin g) J → Space d, Function.Injective P ∧ Valid P ∧ short P (H^9) ∧
      Eucl P = copy R (Fin g) ∧ opt (Eucl P) = opt R ∧ lp (Eucl P) = lp R := by
  obtain ⟨W⟩ := codes (G:=Fin g) a (by rwa [Fintype.card_fin])
  obtain ⟨e⟩ : Nonempty (Axis A (Fin (2*(8*b))) ↪ Fin d) :=
    Function.Embedding.nonempty_of_card_le (by simp [Axis];omega)
  let P := Fusion16.place e ∘ vector T W.toSeparation
  have eq : Eucl P = copy R (Fin g) := by
    funext i j
    apply propext
    simp only [Eucl,edge,P,Function.comp_apply,place_inner,place_sq,gt_iff_lt]
    rw [←sub_pos]
    exact relation T W.toSeparation i j
  have v : Valid P := by
    intro i u
    have h : Eucl P i i := by rw [eq];exact diagonal ..
    simp [Eucl,edge,u] at h
  have r : opt R ≤ Fintype.card (Fin g) := by rwa [Fintype.card_fin]
  refine ⟨P,(place_injective _).comp (different T W.toSeparation),v,short_place e _ ?_ (bounded T W),eq,?_,?_⟩
  · have := T.bound
    positivity
  · rw [eq,integral p r]
  rw [eq,fractional p r]

end
end EpsNets3D.Transversals.Transfer16
