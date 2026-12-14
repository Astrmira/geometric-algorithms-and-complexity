module

public import EpsNetsAnalysis.Transversals.Remaining.ElevenTurn

@[expose] public section
namespace EpsNets3D.Transversals.Eleven
open Finset
open scoped Classical
noncomputable section

open FreeSites Nav
variable {I : Type} [Fintype I] {v : I → Space 4} {S T F : Finset I} {x y z : I}

-- 用每个对面的支撑函数逐点消去正值。无须选取任何横截面。
omit [Fintype I] in
theorem Cut.all_faces (u : Cut v S) (f : ∀ i ∈ S, Face v (S.erase i)) : Face v S := by
  obtain ⟨a,hp,hn⟩ := u
  choose! b hb using f
  let t (i : I) := val v a i / -val v (b i) i
  have neg (i) (hi : i ∈ S) : val v (b i) i < 0 := (hb i hi).2 i (notMem_erase _ _)
  have tp (i) (hi : i ∈ S) : 0 < t i := div_pos (hp i hi) (neg_pos.mpr (neg i hi))
  refine ⟨a+∑ i ∈ S, t i • b i, fun i hi => ?_, fun i hi => ?_⟩
  · rw [val_add,val_sum,Finset.sum_eq_single_of_mem i hi,val_smul]
    · have w : t i * -val v (b i) i = val v a i :=
        div_mul_cancel₀ _ (neg_pos.mpr (neg i hi)).ne'
      linarith
    intro j hj ne
    rw [val_smul,(hb j hj).1 _ (mem_erase.mpr ⟨Ne.symm ne,hi⟩),mul_zero]
  rw [val_add,val_sum]
  exact add_neg_of_neg_of_nonpos (hn i hi) (sum_nonpos fun j hj => by
    rw [val_smul]
    exact mul_nonpos_of_nonneg_of_nonpos (tp j hj).le ((hb j hj).le i))

-- 从一个非最优顶点沿棱严格上升。支撑面即使有多点，也能取出所需的棱。
theorem Hull.ascend (g : Hull v) (a : Plane) (hi : ∃ y, val v a x < val v a y)
    (lo : ∃ z, val v a z < val v a x) :
    ∃ y, val v a x < val v a y ∧ Face v {x,y} := by
  obtain ⟨p,hp⟩ := g.vertex x
  obtain ⟨y,hy⟩ := hi
  obtain ⟨z,hz⟩ := lo
  let b := a - const (val v a x)
  have e (i) : val v b i = val v a i - val v a x := by simp [b]
  have bx : val v b x = 0 := by simp [e]
  obtain ⟨t,tp,h,u,hu,zu⟩ := tilt (b:=b) hp
    (by intro i ih; rw [mem_singleton.mp ih]; exact bx.le) ⟨y, by rw [e];linarith⟩
  have ne : p+t • b ≠ 0 := by
    intro h0
    have q : val v (p+t • b) z < 0 := by
      rw [val_add,val_smul,e]
      exact add_neg_of_nonpos_of_neg (hp.le z) (mul_neg_of_pos_of_neg tp (sub_neg.mpr hz))
    rw [h0,val_zero] at q
    exact lt_irrefl _ q
  rw [e] at hu
  refine ⟨u, sub_pos.mp hu,Face.sub (S:=zeroSet v (p+t • b)) ⟨_,flat h⟩ g ?_ ?_⟩
  · exact (g.small ne (fun i k => mem_zeroSet.mp k)).trans (by decide)
  intro i hi
  rcases mem_insert.mp hi with rfl|hh
  · rw [mem_zeroSet,val_add,val_smul,bx,hp.1 _ (mem_singleton_self _),mul_zero,add_zero]
  exact mem_zeroSet.mpr ((mem_singleton.mp hh).symm ▸ zu)

theorem Cut.neighbor (u : Cut v S) (g : Hull v) (n : S.card = 3) (hx : x ∈ S) :
    ∃ y ∈ S, y ≠ x ∧ Face v {x,y} := by
  obtain ⟨a,hp,hn⟩ := u
  obtain ⟨z,hz⟩ := g.outside (show S.card < 11 by omega)
  by_cases higher : ∃ y, val v a x < val v a y
  · obtain ⟨y,hy,e⟩ := g.ascend a higher ⟨z,lt_trans (hn z hz) (hp x hx)⟩
    exact ⟨y, by by_contra h; linarith [hn y h,hp x hx], by rintro rfl;exact lt_irrefl _ hy,e⟩
  push Not at higher
  obtain ⟨f,hf⟩ := g.vertex x
  have ne : (S.erase x).Nonempty := card_pos.mp (by rw [card_erase_of_mem hx,n];decide)
  obtain ⟨y,hy⟩ := id ne
  let k := (1-val v f y)/val v a y
  have kp : 0 < k := div_pos (by linarith [hf.le y]) (hp y (mem_of_mem_erase hy))
  let b := f + k • a
  have eq (i) : val v b i = val v f i + k * val v a i := by simp [b]
  have win (i) (hi : i ≠ x) : val v b i < val v b x := by
    rw [eq,eq,hf.1 x (mem_singleton_self _)]
    exact add_lt_add_of_lt_of_le (hf.2 i (mt mem_singleton.mp hi))
      (mul_le_mul_of_nonneg_left (higher i) kp.le)
  obtain ⟨q,hq,hmax⟩ := (S.erase x).exists_max_image (val v b) ne
  have one : val v b y = 1 := by
    rw [eq,show k * val v a y = 1-val v f y from
      div_mul_cancel₀ _ (hp y (mem_of_mem_erase hy)).ne']
    ring
  have outside (i) (h : i ∉ S) : val v b i < val v b q := by
    have h0 : val v b i < 0 := by
      rw [eq]
      exact add_neg_of_nonpos_of_neg (hf.le i) (mul_neg_of_pos_of_neg kp (hn i h))
    linarith [hmax y hy]
  obtain ⟨j,hj,e⟩ := g.ascend b ⟨x,win q (mem_erase.mp hq).1⟩ ⟨z,outside z hz⟩
  have eqx : j = x := by
    by_contra h
    by_cases jj : j ∈ S
    · exact hj.not_ge (hmax j (mem_erase.mpr ⟨h,jj⟩))
    exact hj.not_ge (outside j jj).le
  subst j
  exact ⟨q,mem_of_mem_erase hq,(mem_erase.mp hq).1, by rwa [pair_comm]⟩

end
end EpsNets3D.Transversals.Eleven
