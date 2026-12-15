module

public import EpsNetsAnalysis.Transversals.Navigation.Core

@[expose] public section
namespace EpsNets3D.Transversals.Radix
open Finset
open scoped Classical
noncomputable section

variable {ι : Type} [Fintype ι] {q : ℕ} {B c T : ℝ} {p : ι → ℕ}

def weight (B c : ℝ) (j : ℕ) := B^j*c

def code (p : ι → ℕ) (B c : ℝ) (x : ι → Fin q) :=
  ∑ i, weight B c (p i) * (x i).val

def kept (p : ι → ℕ) (h : ι) (x : ι → Fin q) (i : ι) : Fin q :=
  if p h ≤ p i then x i else ⟨0, Nat.zero_lt_of_lt (x i).isLt⟩

def Agree (p : ι → ℕ) (h : ι) (x y : ι → Fin q) :=
  ∀ i, p h ≤ p i → x i = y i

theorem mono (hb : 1 ≤ B) (hc : 0 ≤ c) {j k : ℕ} (jk : j ≤ k) :
    weight B c j ≤ weight B c k :=
  mul_le_mul_of_nonneg_right (pow_le_pow_right₀ hb jk) hc

-- 只用被激活的低位。指数无需连续，未使用的位可以直接丢掉。
omit [Fintype ι] in
theorem tail (hp : Function.Injective p) (hb : 1 < B) (hc : 0 < c)
    (ht : 0 < T) (rad : q*T ≤ B-1)
    (x y : ι → Fin q) (S : Finset ι) (k : ℕ) (below : ∀ i ∈ S, x i ≠ y i → p i < k) :
    |∑ i ∈ S, weight B c (p i) * ((x i).val - ((y i).val : ℝ))| * T ≤ weight B c k := by
  let F := S.filter fun i => x i ≠ y i
  let a := fun j : ℕ => weight B c j * (B-1)
  have pos : 0 < B := by linarith
  have inc : F.image p ⊆ range k := by
    intro j hj
    obtain ⟨i,hi,rfl⟩ := mem_image.mp hj
    exact mem_range.mpr (below i (mem_filter.mp hi).1 (mem_filter.mp hi).2)
  have eq : ∑ i ∈ F, weight B c (p i) * ((x i).val - ((y i).val : ℝ)) =
      ∑ i ∈ S, weight B c (p i) * ((x i).val - ((y i).val : ℝ)) := by
    apply sum_subset (filter_subset _ _)
    intro i hi h
    have same : x i = y i := by
      by_contra ne
      exact h (mem_filter.mpr ⟨hi,ne⟩)
    simp [same]
  rw [← eq]
  refine (mul_le_mul_of_nonneg_right (abs_sum_le_sum_abs _ _) ht.le).trans ?_
  rw [sum_mul]
  have telescope : ∑ j ∈ range k, a j ≤ weight B c k := by
    simp only [a,weight,← sum_mul]
    calc
      _ = ((∑ j ∈ range k, B^j)*(B-1))*c := by ring
      _ ≤ _ := by rw [geom_sum_mul]; linarith
  refine le_trans ?_ ((sum_le_sum_of_subset_of_nonneg inc
    (fun j _ _ => show 0 ≤ a j by unfold a weight; exact mul_nonneg (by positivity) (by linarith))).trans telescope)
  rw [sum_image hp.injOn]
  refine sum_le_sum fun i _ => ?_
  have hx : ((x i).val : ℝ) ≤ q := by exact_mod_cast (x i).isLt.le
  have hy : ((y i).val : ℝ) ≤ q := by exact_mod_cast (y i).isLt.le
  have dif : |((x i).val : ℝ) - (y i).val| ≤ q := abs_le.mpr (by
    constructor <;> linarith [Nat.cast_nonneg (α:=ℝ) (x i).val,Nat.cast_nonneg (α:=ℝ) (y i).val])
  have z : 0 ≤ weight B c (p i) := by unfold weight; positivity
  rw [abs_mul, abs_of_nonneg z, mul_assoc]
  exact mul_le_mul_of_nonneg_left ((mul_le_mul_of_nonneg_right dif ht.le).trans rad) z

theorem total (hp : Function.Injective p) (hb : 1 < B) (hc : 0 < c)
    (ht : 0 < T) (rad : q*T ≤ B-1) (x : ι → Fin q) (k : ℕ) (hk : ∀ i, p i < k) :
    |code p B c x| * T ≤ weight B c k := by
  let y := fun i : ι => (⟨0,Nat.zero_lt_of_lt (x i).isLt⟩ : Fin q)
  simpa [code,y] using tail hp hb hc ht rad x y univ k (fun i _ _ => hk i)

theorem separate (hp : Function.Injective p) (hb : 1 < B) (hc : 0 < c)
    (ht : 15 ≤ T) (rad : q*T ≤ B-1) (x y : ι → Fin q) (h : ι) :
    (Agree p h x y → |code p B c x - code p B c (kept p h y)| * T ≤ weight B c (p h)) ∧
    (¬ Agree p h x y → 14 * weight B c (p h)/15 ≤ |code p B c x - code p B c (kept p h y)|) := by
  have pos : 0 < B := by linarith
  let z := kept p h y
  let d := fun i => weight B c (p i)*((x i).val - ((z i).val : ℝ))
  have eq : code p B c x - code p B c (kept p h y) = ∑ i, d i := by
    simp only [code, ← sum_sub_distrib,d,z,mul_sub]
  rw [eq]
  constructor
  · intro good
    refine tail hp hb hc (by linarith : 0 < T) rad x z univ _ ?_
    intro i _ ne
    by_contra! e
    exact ne (by simp [z,kept,e,good i e])
  · intro bad
    unfold Agree at bad
    push Not at bad
    obtain ⟨i,hi,ne⟩ := bad
    have nz : x i ≠ z i := by simpa [z,kept,hi] using ne
    let F := univ.filter fun j => x j ≠ z j
    obtain ⟨j,mj,maximal⟩ := F.exists_max_image p ⟨i,mem_filter.mpr ⟨mem_univ _,nz⟩⟩
    have big := hi.trans (maximal i (mem_filter.mpr ⟨mem_univ _,nz⟩))
    have rem : |∑ l ∈ univ.erase j, d l| * T ≤ weight B c (p j) := by
      refine tail hp hb hc (by linarith : 0 < T) rad x z _ _ ?_
      intro l ml e
      exact lt_of_le_of_ne (maximal l (mem_filter.mpr ⟨mem_univ _,e⟩))
        (fun w => (mem_erase.mp ml).1 (hp w))
    have diff : (x j).val ≠ (z j).val := fun v => (mem_filter.mp mj).2 (Fin.ext v)
    have dist : 1 ≤ |((x j).val : ℝ) - (z j).val| := by
      rcases lt_or_gt_of_ne diff with b|b
      · have a : ((x j).val : ℝ) + 1 ≤ (z j).val := by exact_mod_cast b
        linarith [neg_le_abs ((x j).val - ((z j).val : ℝ))]
      · have a : ((z j).val : ℝ) + 1 ≤ (x j).val := by exact_mod_cast b
        linarith [le_abs_self ((x j).val - ((z j).val : ℝ))]
    have large : weight B c (p j) ≤ |d j| := by
      have wx : 0 ≤ weight B c (p j) := by unfold weight; positivity
      unfold d
      rw [abs_mul,abs_of_nonneg wx]
      exact le_mul_of_one_le_right wx dist
    rw [← add_sum_erase _ d (mem_univ j)]
    have f := abs_add_le (d j + ∑ l ∈ univ.erase j, d l) (-(∑ l ∈ univ.erase j, d l))
    rw [add_neg_cancel_right, abs_neg] at f
    linarith only [large,f,mono hb.le hc.le big,rem,
      mul_le_mul_of_nonneg_left ht (abs_nonneg (∑ l ∈ univ.erase j, d l))]

end
end EpsNets3D.Transversals.Radix
