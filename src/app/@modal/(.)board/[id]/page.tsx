import Modal from "@/components/Modal";
import BoardDetailPage from "@/app/board/[id]/page";
import AspectScroll from "@/components/AspectScroll";

export default function Page({params} : {params : Promise<{ id: string }>}) {
    return (
        <Modal containerClassName="w-full max-w-270 px-4">
            <AspectScroll ratio={0.85}>
                <BoardDetailPage params={params} />
            </AspectScroll>
        </Modal>
    );
}