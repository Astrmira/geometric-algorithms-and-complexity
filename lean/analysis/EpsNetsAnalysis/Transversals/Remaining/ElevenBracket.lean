module

public import EpsNetsAnalysis.Transversals.Remaining.ElevenCircuit

@[expose] public section
namespace EpsNets3D.Transversals.Eleven
open Finset
open scoped Classical
noncomputable section

open FreeSites Nav
variable {I : Type} [Fintype I] {v : I → Space 4} {S T F : Finset I} {x y z : I}

-- 固定前四列后，最后一列给出一个真正的仿射分数。
theorem Hull.br_plane (g : Hull v) (a b c d : I) :
    ∃ q, (∀ i ∈ ({a,b,c,d} : Finset I), val v q i = 0) ∧
      ∀ i, val v q i = br v a b c d i := by
  let A : Finset I := {a,b,c,d}
  have s : A.card ≤ 4 := by
    exact (card_insert_le _ _).trans (Nat.succ_le_succ ((card_insert_le _ _).trans
      (Nat.succ_le_succ ((card_insert_le _ _).trans (by simp)))))
  obtain ⟨i,hi⟩ := g.outside (show A.card < 11 by omega)
  obtain ⟨p,hp⟩ := g.interp (show (insert i A).card ≤ 5 by
    rw [card_insert_of_notMem hi];omega) (fun j => if j = i then 1 else 0)
  have pi : val v p i = 1 := by simpa using hp i (mem_insert_self _ _)
  have u (j) (hj : j ∈ A) : val v p j = 0 := by
    have ji : j ≠ i := fun h => hi (h ▸ hj)
    simpa [ji] using hp j (mem_insert_of_mem hj)
  refine ⟨br v a b c d i • p,fun j hj => ?_, fun j => ?_⟩
  · rw [val_smul,u j hj,mul_zero]
  rw [val_smul]
  have w := circuit v p a b c d i j
  rw [u a (by simp [A]),u b (by simp [A]),u c (by simp [A]),u d (by simp [A]),pi] at w
  linear_combination -w

theorem Hull.plucker (g : Hull v) (a b c i j k l : I) :
    br v a b c i j * br v a b c k l - br v a b c i k * br v a b c j l +
      br v a b c i l * br v a b c j k = 0 := by
  obtain ⟨p,z,h⟩ := g.br_plane a b c i
  have w := circuit v p a b c j k l
  rw [z a (by simp),z b (by simp),z c (by simp),h j,h k,h l] at w
  linear_combination -w

theorem Hull.br_iff (g : Hull v) (a b c d i : I)
    (k : ({a,b,c,d} : Finset I).card = 4) :
    br v a b c d i = 0 ↔ i ∈ ({a,b,c,d} : Finset I) := by
  obtain ⟨q,z,h⟩ := g.br_plane a b c d
  refine ⟨fun e => ?_,fun t => (h i).symm.trans (z _ t)⟩
  by_contra t
  apply g.br_ne _ e
  have eq : ({a,b,c,d,i} : Finset I) = insert i {a,b,c,d} := by
    ext; simp only [mem_insert,mem_singleton];tauto
  rw [eq,card_insert_of_notMem t,k]

-- 零面含四个顶点时任意两个此类非零支撑分数成比例。
omit [Fintype I] in
theorem br_ratio (a b c d : I) {p : Plane}
    (e : Exposes v p {a,b,c,d}) (x y : I) :
    val v p x * br v a b c d y = val v p y * br v a b c d x := by
  have w := circuit v p a b c d x y
  rw [e.1 a (by simp),e.1 b (by simp),e.1 c (by simp),e.1 d (by simp)] at w
  linear_combination w


-- 法向量两侧符号相同恰刻画一个四点面。
theorem Hull.one_side (g : Hull v) (a b c d : I)
    (k : ({a,b,c,d} : Finset I).card = 4) :
    Face v {a,b,c,d} ↔
      ∀ x, x ∉ ({a,b,c,d} : Finset I) → ∀ y, y ∉ ({a,b,c,d} : Finset I) →
      0 < br v a b c d x * br v a b c d y := by
  constructor
  · rintro ⟨p,h⟩ x hx y hy
    have ratio := br_ratio a b c d h x y
    have l := mul_neg_of_neg_of_pos (h.2 y hy)
      (sq_pos_of_ne_zero (mt (g.br_iff _ _ _ _ _ k).mp hx))
    have lt : val v p x * (br v a b c d x * br v a b c d y) < 0 := by
      rw [show val v p x * (br v a b c d x * br v a b c d y) =
        (val v p x * br v a b c d y) * br v a b c d x by ring, ratio,
        mul_assoc,← pow_two]
      exact l
    by_contra! non
    exact lt.not_ge (mul_nonneg_of_nonpos_of_nonpos (h.le x) non)
  intro h
  obtain ⟨x,hx⟩ := g.outside (show ({a,b,c,d} : Finset I).card < 11 by omega)
  obtain ⟨p,z,w⟩ := g.br_plane a b c d
  refine ⟨(-br v a b c d x) • p,fun i hi => ?_,fun i hi => ?_⟩
  · rw [val_smul,z i hi,mul_zero]
  rw [val_smul,w,neg_mul]
  exact neg_neg_of_pos (h x hx i hi)

end
end EpsNets3D.Transversals.Eleven
