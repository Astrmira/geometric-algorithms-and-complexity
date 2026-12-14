module

public import EpsNetsAnalysis.Transversals.Remaining.ElevenFace

@[expose] public section
namespace EpsNets3D.Transversals.Eleven
open Finset
open scoped Classical
noncomputable section

open FreeSites Nav
variable {I : Type} [Fintype I] {v : I → Space 4} {S T F : Finset I} {x y z : I}

variable {a b : Plane}

def zeroSet (v : I → Space 4) (a : Plane) := univ.filter (fun i => val v a i = 0)
@[simp] theorem mem_zeroSet : x ∈ zeroSet v a ↔ val v a x = 0 := by simp [zeroSet]

theorem flat (h : ∀ i, val v a i ≤ 0) : Exposes v a (zeroSet v a) :=
  ⟨fun _ hi => mem_zeroSet.mp hi, fun i hi => (h i).lt_of_ne (mt mem_zeroSet.mpr hi)⟩

-- 保留零面上已有的比较，同时把所有外点压到严格负侧。
theorem Exposes.boost (e : Exposes v a S) (b : Plane) :
    ∃ p, (∀ i ∈ S, val v p i = val v b i) ∧ (∀ i, i ∉ S → val v p i < 0) := by
  by_cases h : S = univ
  · exact ⟨b,fun _ _ => rfl,fun i u => (u (h.symm ▸ mem_univ i)).elim⟩
  have ne : Sᶜ.Nonempty := by
    by_contra f
    apply h
    exact eq_univ_iff_forall.mpr fun i => by
      by_contra hi
      exact f ⟨i,mem_compl.mpr hi⟩
  obtain ⟨k,_,hk⟩ := Sᶜ.exists_max_image (fun i => val v b i / -val v a i) ne
  let t := val v b k / -val v a k + 1
  refine ⟨b + t • a,fun i hi => by rw [val_add,val_smul,e.1 _ hi,mul_zero,add_zero],?_⟩
  intro i hi
  have bd : val v b i / -val v a i < t := lt_of_le_of_lt (hk i (mem_compl.mpr hi))
    (lt_add_one _)
  have p := (div_lt_iff₀ (neg_pos.mpr (e.2 i hi))).mp bd
  rw [val_add,val_smul]
  linarith

theorem Face.sub (e : Face v S) (g : Hull v) (n : S.card ≤ 5) (t : T ⊆ S) : Face v T := by
  obtain ⟨a,ha⟩ := e
  obtain ⟨b,hb⟩ := g.interp n (fun i => if i ∈ T then 0 else -1)
  obtain ⟨p,hp,hn⟩ := ha.boost b
  refine ⟨p,fun i hi => ?_, fun i hi => ?_⟩
  · rw [hp i (t hi), hb i (t hi), ite_eq_left hi]
  by_cases s : i ∈ S
  · rw [hp i s,hb i s,ite_eq_right hi];norm_num
  exact hn i s

theorem Face.cut (e : Face v S) : Cut v S := by
  obtain ⟨a,ha⟩ := e
  obtain ⟨p,hp,hn⟩ := ha.boost (const 1)
  exact ⟨p, fun i hi => by rw [hp i hi,val_const];norm_num,hn⟩

-- 以指定方向转动支撑超平面，直到第一个新顶点接触。
theorem tilt (e : Exposes v a S) (s : ∀ i ∈ S, val v b i ≤ 0)
    (h : ∃ i, 0 < val v b i) :
    ∃ t : ℝ, 0 < t ∧ (∀ i, val v (a+t • b) i ≤ 0) ∧
      ∃ i, 0 < val v b i ∧ val v (a+t • b) i = 0 := by
  let pos := univ.filter (fun i => 0 < val v b i)
  have ne : pos.Nonempty := by
    obtain ⟨i,hi⟩ := h
    exact ⟨i,mem_filter.mpr ⟨mem_univ _,hi⟩⟩
  obtain ⟨k,hk,hm⟩ := pos.exists_min_image (fun i => -val v a i / val v b i) ne
  have pk := (mem_filter.mp hk).2
  have nk : k ∉ S := fun l => pk.not_ge (s k l)
  let t := -val v a k / val v b k
  have tp : 0 < t := div_pos (neg_pos.mpr (e.2 k nk)) pk
  refine ⟨t,tp,?_,k,pk,?_⟩
  · intro i
    rw [val_add,val_smul]
    by_cases ip : 0 < val v b i
    · have l : t * val v b i ≤ -val v a i :=
        (le_div_iff₀ ip).mp (hm i (mem_filter.mpr ⟨mem_univ _,ip⟩))
      linarith
    exact add_nonpos (e.le i) (mul_nonpos_of_nonneg_of_nonpos tp.le (le_of_not_gt ip))
  rw [val_add,val_smul,show t * val v b k = _ from div_mul_cancel₀ _ pk.ne', add_neg_cancel]

end
end EpsNets3D.Transversals.Eleven
